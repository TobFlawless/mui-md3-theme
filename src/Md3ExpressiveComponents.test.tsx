import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Slider from '@mui/material/Slider';
import { ThemeProvider } from '@mui/material/styles';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
    Md3Carousel,
    Md3DockedToolbar,
    Md3FabMenu,
    Md3FilterChip,
    Md3FloatingToolbar,
    Md3IconButton,
    Md3LoadingIndicator,
    Md3ResponsiveSheet,
    Md3RichTooltip,
    Md3SearchBar,
    Md3SegmentedList,
    Md3SegmentedListItem,
    Md3SideSheet,
    Md3SplitButton,
    Md3WavyCircularProgress,
    Md3WavyLinearProgress,
    ResponsiveSheet,
    createMd3Theme,
} from './index.js';

function withTheme(ui: React.ReactNode, mode: 'light' | 'dark' = 'light') {
    const theme = createMd3Theme({
        mode,
        primaryColor: '#093a80',
        secondaryColor: '#e2ba44',
    });
    return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

describe('M3 Expressive components & theme overrides', () => {
    afterEach(cleanup);

    it('renders Md3ResponsiveSheet as Dialog on desktop and Bottom Sheet with drag handle on sheet mode', () => {
        const onClose = vi.fn();
        expect(ResponsiveSheet).toBe(Md3ResponsiveSheet);

        const { rerender } = withTheme(
            <Md3ResponsiveSheet
                open
                onClose={onClose}
                mode="dialog"
                title="Desktop Dialog"
                actions={<Button>Done</Button>}
            >
                Dialog body
            </Md3ResponsiveSheet>,
        );

        expect(
            screen.getByRole('dialog', { name: 'Desktop Dialog' }),
        ).toBeInTheDocument();
        expect(
            screen.getByRole('button', { name: 'Done' }),
        ).toBeInTheDocument();

        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        rerender(
            <ThemeProvider theme={theme}>
                <Md3ResponsiveSheet
                    open
                    onClose={onClose}
                    mode="sheet"
                    title="Mobile Sheet"
                    actions={<Button>Done</Button>}
                    actionsOnComputerOnly
                >
                    Sheet body
                </Md3ResponsiveSheet>
            </ThemeProvider>,
        );

        expect(
            screen.getByRole('dialog', { name: 'Mobile Sheet' }),
        ).toBeInTheDocument();
        expect(
            document.querySelector('.Md3ResponsiveSheet-dragHandle'),
        ).not.toBeNull();
        expect(screen.queryByRole('button', { name: 'Done' })).toBeNull();
    });

    it('renders Md3IconButton variants and morphs corner radius when toggled', () => {
        const { rerender } = withTheme(
            <Md3IconButton
                variant="filled"
                selected={false}
                aria-label="Favorite"
            >
                <span>♡</span>
            </Md3IconButton>,
        );

        const btn = screen.getByRole('button', { name: 'Favorite' });
        expect(btn).toHaveAttribute('aria-pressed', 'false');
        const unselectedRadius = getComputedStyle(btn).borderRadius;

        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        rerender(
            <ThemeProvider theme={theme}>
                <Md3IconButton
                    variant="filled"
                    selected
                    selectedIcon={<span>♥</span>}
                    aria-label="Favorite"
                >
                    <span>♡</span>
                </Md3IconButton>
            </ThemeProvider>,
        );

        expect(btn).toHaveAttribute('aria-pressed', 'true');
        expect(btn).toHaveTextContent('♥');
        expect(getComputedStyle(btn).borderRadius).not.toBe(unselectedRadius);
    });

    it('fires primary action and opens dropdown actions in Md3SplitButton', () => {
        const onPrimary = vi.fn();
        const onSecondary = vi.fn();

        withTheme(
            <Md3SplitButton
                label="Save"
                onClick={onPrimary}
                actions={[
                    {
                        id: 'draft',
                        label: 'Save as draft',
                        onClick: onSecondary,
                    },
                ]}
            />,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Save' }));
        expect(onPrimary).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole('button', { name: 'More options' }));
        fireEvent.click(
            screen.getByRole('menuitem', { name: 'Save as draft' }),
        );
        expect(onSecondary).toHaveBeenCalledTimes(1);
    });

    it('opens Md3FabMenu, runs item action, and closes on Escape', () => {
        const onItem = vi.fn();

        withTheme(
            <Md3FabMenu
                items={[
                    {
                        id: 'new',
                        label: 'New event',
                        icon: <span>+</span>,
                        onClick: onItem,
                    },
                    {
                        id: 'import',
                        label: 'Import CSV',
                        icon: <span>↑</span>,
                        onClick: vi.fn(),
                    },
                ]}
            />,
        );

        const trigger = screen.getByRole('button', { name: 'Actions' });
        expect(screen.queryByRole('menu')).toBeNull();

        fireEvent.click(trigger);
        expect(screen.getByRole('menu')).toBeInTheDocument();

        fireEvent.keyDown(window, { key: 'Escape' });
        expect(screen.queryByRole('menu')).toBeNull();

        fireEvent.click(screen.getByRole('button', { name: 'Actions' }));
        fireEvent.click(screen.getByRole('menuitem', { name: /New event/i }));
        expect(onItem).toHaveBeenCalledTimes(1);
        expect(screen.queryByRole('menu')).toBeNull();
    });

    it('renders Md3LoadingIndicator and wavy progress indicators with accessible progressbar roles', () => {
        withTheme(
            <>
                <Md3LoadingIndicator contained aria-label="Loading items" />
                <Md3WavyLinearProgress value={64} aria-label="Upload" />
                <Md3WavyCircularProgress value={42} aria-label="Sync" />
            </>,
        );

        expect(
            screen.getByRole('progressbar', { name: 'Loading items' }),
        ).toHaveAttribute('data-contained', 'true');
        expect(
            screen.getByRole('progressbar', { name: 'Upload' }),
        ).toHaveAttribute('aria-valuenow', '64');
        expect(
            screen.getByRole('progressbar', { name: 'Sync' }),
        ).toHaveAttribute('aria-valuenow', '42');
    });

    it('moves the determinate Md3WavyLinearProgress bar with prefers-reduced-motion', () => {
        vi.stubGlobal('matchMedia', (query: string) => ({
            matches: query === '(prefers-reduced-motion: reduce)',
            media: query,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            addListener: vi.fn(),
            removeListener: vi.fn(),
        }));
        try {
            const theme = createMd3Theme({
                mode: 'light',
                primaryColor: '#093a80',
            });
            const ui = (value: number) => (
                <ThemeProvider theme={theme}>
                    <Md3WavyLinearProgress value={value} />
                </ThemeProvider>
            );
            const { container, rerender } = render(ui(10));
            const barPath = () =>
                container.querySelector('path')?.getAttribute('d');
            const before = barPath();
            expect(before).toBeTruthy();

            rerender(ui(90));
            expect(barPath()).not.toBe(before);
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('handles typing, submit, clear, and docked results in Md3SearchBar', () => {
        const onSubmit = vi.fn();

        withTheme(
            <Md3SearchBar placeholder="Search guests" onSubmit={onSubmit}>
                <div>Result row</div>
            </Md3SearchBar>,
        );

        const input = screen.getByRole('searchbox', { name: 'Search' });
        fireEvent.focus(input);
        expect(screen.getByTestId('md3-search-results')).toBeInTheDocument();

        fireEvent.change(input, { target: { value: 'Tobias' } });
        fireEvent.keyDown(input, { key: 'Enter' });
        expect(onSubmit).toHaveBeenCalledWith('Tobias');

        fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
        expect(input).toHaveValue('');
    });

    it('renders Md3SideSheet (standard & modal), Md3FloatingToolbar, Md3SegmentedList, and Md3Carousel', () => {
        const onClose = vi.fn();
        const onSelectItem = vi.fn();
        const onCardClick = vi.fn();

        withTheme(
            <>
                <Md3FloatingToolbar variant="vibrant" aria-label="Editor tools">
                    <Button size="small">Bold</Button>
                </Md3FloatingToolbar>
                <Md3SideSheet
                    open
                    variant="standard"
                    title="Inspector"
                    onClose={onClose}
                >
                    Inspector body
                </Md3SideSheet>
                <Md3SegmentedList aria-label="Settings list">
                    <Md3SegmentedListItem
                        headline="Notifications"
                        supportingText="Push & email"
                        selected
                        onClick={onSelectItem}
                    />
                    <Md3SegmentedListItem headline="Privacy" />
                </Md3SegmentedList>
                <Md3Carousel
                    items={[
                        {
                            id: '1',
                            content: <div>Art 1</div>,
                            title: 'Slide One',
                            onClick: onCardClick,
                        },
                        {
                            id: '2',
                            content: <div>Art 2</div>,
                            title: 'Slide Two',
                        },
                    ]}
                />
            </>,
        );

        expect(
            screen.getByRole('toolbar', { name: 'Editor tools' }),
        ).toHaveAttribute('data-variant', 'vibrant');
        expect(screen.getByText('Inspector body')).toBeInTheDocument();
        fireEvent.click(
            screen.getByRole('button', { name: 'Close side sheet' }),
        );
        expect(onClose).toHaveBeenCalledTimes(1);

        const listItem = screen.getByRole('button', {
            name: /Notifications/i,
        });
        expect(listItem).toHaveClass('Mui-selected');
        fireEvent.click(listItem);
        expect(onSelectItem).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole('button', { name: 'Slide One' }));
        expect(onCardClick).toHaveBeenCalledTimes(1);
    });

    it('applies MD3 elevated button, filled card, and expressive slider overrides', () => {
        const { container } = withTheme(
            <>
                <Button variant="elevated">Elevated</Button>
                <Card variant="filled">Filled card</Card>
                <Slider defaultValue={40} aria-label="Volume" />
            </>,
            'dark',
        );

        expect(
            screen.getByRole('button', { name: 'Elevated' }),
        ).toBeInTheDocument();
        expect(screen.getByText('Filled card')).toBeInTheDocument();
        const thumb = container.querySelector('.MuiSlider-thumb') as Element;
        expect(getComputedStyle(thumb).width).toBe('4px');
        expect(getComputedStyle(thumb).height).toBe('44px');
    });

    it('renders Md3FilterChip with toggleable checkmark, Md3RichTooltip, Md3DockedToolbar, and xs/xl buttons', () => {
        const onToggle = vi.fn();
        const onLearnMore = vi.fn();

        withTheme(
            <>
                <Md3FilterChip
                    label="Active only"
                    selected={false}
                    onChange={onToggle}
                />
                <Md3FilterChip label="Checked" selected onChange={vi.fn()} />
                <Md3RichTooltip
                    open
                    subhead="Rich Tooltip"
                    description="Explains complex controls with an action."
                    actions={
                        <Button size="xs" onClick={onLearnMore}>
                            Learn more
                        </Button>
                    }
                >
                    <Button size="xl" variant="contained">
                        Expressive XL
                    </Button>
                </Md3RichTooltip>
                <Md3DockedToolbar
                    aria-label="Bottom actions"
                    fab={<Button size="xs">New</Button>}
                >
                    <Button size="xs">Edit</Button>
                </Md3DockedToolbar>
            </>,
        );

        const unselectedChip = screen.getByRole('button', {
            name: 'Active only',
        });
        expect(unselectedChip).toHaveAttribute('aria-pressed', 'false');
        fireEvent.click(unselectedChip);
        expect(onToggle).toHaveBeenCalledWith(true, expect.anything());

        const selectedChip = screen.getByRole('button', { name: 'Checked' });
        expect(selectedChip).toHaveAttribute('aria-pressed', 'true');
        expect(
            selectedChip.querySelector('[data-testid="md3-filter-chip-check"]'),
        ).not.toBeNull();

        expect(screen.getByText('Rich Tooltip')).toBeInTheDocument();
        fireEvent.click(screen.getByRole('button', { name: 'Learn more' }));
        expect(onLearnMore).toHaveBeenCalledTimes(1);

        expect(
            screen.getByRole('toolbar', { name: 'Bottom actions' }),
        ).toBeInTheDocument();
        expect(
            getComputedStyle(
                screen.getByRole('button', { name: 'Expressive XL' }),
            ).minHeight,
        ).toBe('96px');
    });
});
