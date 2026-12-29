import Fab from '@mui/material/Fab';
import { ThemeProvider } from '@mui/material/styles';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    Md3NavigationRail,
    Md3NavigationRailItem,
    Md3NavigationRailSection,
    createMd3Theme,
    useMd3NavigationRail,
} from './index.js';

function ControlledRail({
    variant = 'standard',
    defaultExpanded = false,
}: {
    variant?: 'standard' | 'modal';
    defaultExpanded?: boolean;
}) {
    const [value, setValue] = useState('inbox');
    const theme = createMd3Theme({ mode: 'light', primaryColor: '#093a80' });

    return (
        <ThemeProvider theme={theme}>
            <Md3NavigationRail
                value={value}
                onChange={(_e, next) => setValue(next)}
                variant={variant}
                defaultExpanded={defaultExpanded}
                showMenuButton
                fab={({ expanded }) => (
                    <Fab
                        color="primary"
                        variant={expanded ? 'extended' : 'circular'}
                        aria-label="Compose"
                    >
                        {expanded ? 'Compose' : '+'}
                    </Fab>
                )}
                footer={<div data-testid="rail-footer">Settings</div>}
            >
                <Md3NavigationRailItem
                    value="inbox"
                    icon={<span data-testid="inbox-outlined">I</span>}
                    selectedIcon={<span data-testid="inbox-filled">IF</span>}
                    label="Inbox"
                    badge={12}
                />
                <Md3NavigationRailItem
                    value="sent"
                    icon={<span>S</span>}
                    label="Sent"
                    badge={true}
                />
                <Md3NavigationRailSection title="Labels">
                    <Md3NavigationRailItem
                        value="archive"
                        icon={<span>A</span>}
                        label="Archive"
                        badge={1500}
                    />
                    <Md3NavigationRailItem
                        value="trash"
                        icon={<span>T</span>}
                        label="Trash"
                        badge={0}
                        disabled
                    />
                </Md3NavigationRailSection>
            </Md3NavigationRail>
        </ThemeProvider>
    );
}

describe('Md3NavigationRail', () => {
    afterEach(cleanup);

    it('manages selection, active aria-current, and selectedIcon swapping', () => {
        render(<ControlledRail />);

        const nav = screen.getByRole('navigation', { name: 'Navigation' });
        expect(nav).toHaveAttribute('data-expanded', 'false');
        expect(getComputedStyle(nav).width).toBe('96px');

        const inbox = screen.getByRole('button', { name: /Inbox/i });
        const sent = screen.getByRole('button', { name: /Sent/i });

        expect(inbox).toHaveAttribute('aria-current', 'page');
        expect(inbox).toHaveClass('Mui-selected');
        expect(screen.getByTestId('inbox-filled')).toBeInTheDocument();
        expect(screen.queryByTestId('inbox-outlined')).toBeNull();
        expect(sent).not.toHaveAttribute('aria-current');

        fireEvent.click(sent);

        expect(sent).toHaveAttribute('aria-current', 'page');
        expect(sent).toHaveClass('Mui-selected');
        expect(inbox).not.toHaveAttribute('aria-current');
        expect(screen.getByTestId('inbox-outlined')).toBeInTheDocument();
    });

    it('expands and collapses via the menu toggle with persistent morphing pill DOM nodes', () => {
        render(<ControlledRail />);

        const nav = screen.getByRole('navigation');
        const toggle = screen.getByRole('button', {
            name: 'Expand navigation',
        });
        const inboxButtonBefore = screen.getByRole('button', {
            name: /Inbox/i,
        });
        const indicatorBefore = inboxButtonBefore.querySelector(
            '.Md3NavigationRailItem-indicator',
        );

        expect(toggle).toHaveAttribute('aria-expanded', 'false');
        const sectionTitle = document.querySelector(
            '.Md3NavigationRail-sectionTitle',
        ) as Element;
        expect(sectionTitle).toHaveAttribute('aria-hidden', 'true');
        expect(
            screen.getByRole('button', { name: 'Compose' }),
        ).toHaveTextContent('+');

        fireEvent.click(toggle);

        expect(nav).toHaveAttribute('data-expanded', 'true');
        expect(getComputedStyle(nav).width).toBe('240px');
        expect(
            screen.getByRole('button', { name: 'Collapse navigation' }),
        ).toHaveAttribute('aria-expanded', 'true');
        expect(sectionTitle).toHaveAttribute('aria-hidden', 'false');
        expect(screen.getByText('Labels')).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Compose' }),
        ).toHaveTextContent('Compose');
        expect(screen.getByTestId('rail-footer')).toBeInTheDocument();

        // Same button & morphing indicator pill DOM node stay mounted across expand -> collapse
        const inboxButtonExpanded = screen.getByRole('button', {
            name: /Inbox/i,
        });
        expect(inboxButtonExpanded).toBe(inboxButtonBefore);
        expect(
            inboxButtonExpanded.querySelector(
                '.Md3NavigationRailItem-indicator',
            ),
        ).toBe(indicatorBefore);

        fireEvent.click(
            screen.getByRole('button', { name: 'Collapse navigation' }),
        );
        expect(nav).toHaveAttribute('data-expanded', 'false');
        expect(getComputedStyle(nav).width).toBe('96px');
        expect(sectionTitle).toHaveAttribute('aria-hidden', 'true');
        expect(
            screen
                .getByRole('button', { name: /Inbox/i })
                .querySelector('.Md3NavigationRailItem-indicator'),
        ).toBe(indicatorBefore);
    });

    it('renders dot, numeric (capped at 999+), and hides zero badges above the icon', () => {
        render(<ControlledRail />);

        const badges = screen.getAllByTestId('md3-nav-rail-badge');
        // inbox (12), sent (dot), archive (999+); trash has badge=0 so none
        expect(badges).toHaveLength(3);
        expect(badges[0]).toHaveTextContent('12');
        expect(badges[1]).toHaveClass('Md3NavigationRailItem-badgeDot');
        expect(badges[2]).toHaveTextContent('999+');

        // Collapsed badges are anchored inside the 24x24 icon wrapper and stacked above the icon
        for (const badge of badges) {
            expect(badge.closest('.Md3NavigationRailItem-icon')).not.toBeNull();
            expect(Number(getComputedStyle(badge).zIndex)).toBeGreaterThan(1);
        }
        // Large pill badges anchor from `left` so wide labels (999+) grow outward instead of covering the icon
        expect(getComputedStyle(badges[2]).left).toBe('12px');
    });

    it('supports modal overlay expansion with scrim click, Escape key, and closeOnSelect', () => {
        render(<ControlledRail variant="modal" />);

        const nav = screen.getByRole('navigation');
        expect(screen.queryByTestId('md3-nav-rail-scrim')).toBeNull();

        fireEvent.click(
            screen.getByRole('button', { name: 'Expand navigation' }),
        );
        expect(nav).toHaveAttribute('data-expanded', 'true');
        expect(screen.getByTestId('md3-nav-rail-scrim')).toBeInTheDocument();

        // Dismiss via scrim click
        fireEvent.click(screen.getByTestId('md3-nav-rail-scrim'));
        expect(nav).toHaveAttribute('data-expanded', 'false');
        expect(screen.queryByTestId('md3-nav-rail-scrim')).toBeNull();

        // Re-open and dismiss via Escape
        fireEvent.click(
            screen.getByRole('button', { name: 'Expand navigation' }),
        );
        expect(nav).toHaveAttribute('data-expanded', 'true');
        fireEvent.keyDown(window, { key: 'Escape' });
        expect(nav).toHaveAttribute('data-expanded', 'false');

        // Re-open and select an item -> closes automatically in modal mode
        fireEvent.click(
            screen.getByRole('button', { name: 'Expand navigation' }),
        );
        fireEvent.click(screen.getByRole('button', { name: /Sent/i }));
        expect(nav).toHaveAttribute('data-expanded', 'false');
    });

    it('supports controlled expanded state, labelVisibility modes, and link items', () => {
        const onExpandedChange = vi.fn();
        const theme = createMd3Theme({ mode: 'dark', primaryColor: '#093a80' });

        render(
            <ThemeProvider theme={theme}>
                <Md3NavigationRail
                    expanded={false}
                    onExpandedChange={onExpandedChange}
                    showMenuButton
                    labelVisibility="selected"
                >
                    <Md3NavigationRailItem
                        href="/home"
                        selected
                        icon={<span>H</span>}
                        label="Home"
                    />
                    <Md3NavigationRailItem
                        href="/explore"
                        selected={false}
                        icon={<span>E</span>}
                        label="Explore"
                    />
                </Md3NavigationRail>
            </ThemeProvider>,
        );

        fireEvent.click(
            screen.getByRole('button', { name: 'Expand navigation' }),
        );
        expect(onExpandedChange).toHaveBeenCalledWith(true);

        const homeLink = screen.getByRole('link', { name: /Home/i });
        const exploreLink = screen.getByRole('link', { name: 'Explore' });

        expect(homeLink).toHaveAttribute('href', '/home');
        expect(homeLink).toHaveAttribute('aria-current', 'page');
        expect(
            homeLink.querySelector('.Md3NavigationRailItem-collapsedLabelWrap'),
        ).toHaveAttribute('aria-hidden', 'false');
        // Unselected label is hidden in labelVisibility="selected" while collapsed
        expect(
            exploreLink.querySelector(
                '.Md3NavigationRailItem-collapsedLabelWrap',
            ),
        ).toHaveAttribute('aria-hidden', 'true');
        expect(
            exploreLink.querySelector('.Md3NavigationRailItem-expandedLabel'),
        ).toHaveAttribute('aria-hidden', 'true');
    });

    it('throws when useMd3NavigationRail is called outside Md3NavigationRail', () => {
        const errorSpy = vi
            .spyOn(console, 'error')
            .mockImplementation(() => {});

        function OrphanConsumer() {
            useMd3NavigationRail();
            return null;
        }

        expect(() => render(<OrphanConsumer />)).toThrow(
            /useMd3NavigationRail must be used within an <Md3NavigationRail>/,
        );
        errorSpy.mockRestore();
    });
});
