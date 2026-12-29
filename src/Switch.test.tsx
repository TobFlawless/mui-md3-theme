import Switch from '@mui/material/Switch';
import { ThemeProvider, getContrastRatio } from '@mui/material/styles';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createMd3Theme } from './index.js';

describe('MD3 Switch', () => {
    afterEach(() => {
        cleanup();
        vi.restoreAllMocks();
    });

    it('renders check and dash icons inside the handle by default and switches active icon on toggle', () => {
        const errorSpy = vi
            .spyOn(console, 'error')
            .mockImplementation(() => {});
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });

        const { container } = render(
            <ThemeProvider theme={theme}>
                <Switch slotProps={{ input: { 'aria-label': 'Dark mode' } }} />
            </ThemeProvider>,
        );

        const input = screen.getByRole('switch', { name: 'Dark mode' });
        const iconOff = screen.getByTestId('md3-switch-icon-off');
        const iconOn = screen.getByTestId('md3-switch-icon-on');
        const thumb = container.querySelector('.MuiSwitch-thumb') as Element;

        expect(input).not.toBeChecked();
        expect(getComputedStyle(thumb).width).toBe('24px');
        expect(getComputedStyle(thumb).height).toBe('24px');
        expect(getComputedStyle(iconOff).opacity).toBe('1');
        expect(getComputedStyle(iconOn).opacity).toBe('0');

        fireEvent.click(input);

        expect(input).toBeChecked();
        expect(getComputedStyle(thumb).width).toBe('24px');
        expect(getComputedStyle(iconOff).opacity).toBe('0');
        expect(getComputedStyle(iconOn).opacity).toBe('1');
        expect(errorSpy).not.toHaveBeenCalled();
    });

    it('hides icons and uses the smaller MD3 unselected handle when hideIcons is set, without DOM warnings', () => {
        const errorSpy = vi
            .spyOn(console, 'error')
            .mockImplementation(() => {});
        const theme = createMd3Theme({ mode: 'dark', primaryColor: '#093a80' });

        const { container } = render(
            <ThemeProvider theme={theme}>
                <Switch
                    hideIcons
                    slotProps={{ input: { 'aria-label': 'Clean toggle' } }}
                />
            </ThemeProvider>,
        );

        const input = screen.getByRole('switch', { name: 'Clean toggle' });
        const thumb = container.querySelector('.MuiSwitch-thumb') as Element;

        expect(screen.queryByTestId('md3-switch-icon-off')).toBeNull();
        expect(screen.queryByTestId('md3-switch-icon-on')).toBeNull();
        expect(container.querySelector('[hideicons]')).toBeNull();
        expect(getComputedStyle(thumb).width).toBe('16px');
        expect(getComputedStyle(thumb).height).toBe('16px');

        fireEvent.click(input);

        expect(getComputedStyle(thumb).width).toBe('24px');
        expect(getComputedStyle(thumb).height).toBe('24px');
        expect(errorSpy).not.toHaveBeenCalled();
    });

    it('sizes small switches properly with and without icons', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });

        const { container } = render(
            <ThemeProvider theme={theme}>
                <Switch
                    size="small"
                    slotProps={{ input: { 'aria-label': 'Small with icons' } }}
                />
                <Switch
                    size="small"
                    hideIcons
                    slotProps={{ input: { 'aria-label': 'Small no icons' } }}
                />
            </ThemeProvider>,
        );

        const thumbs = container.querySelectorAll('.MuiSwitch-thumb');
        expect(getComputedStyle(thumbs[0]).width).toBe('18px');
        expect(getComputedStyle(thumbs[1]).width).toBe('12px');

        const iconOff = screen.getByTestId('md3-switch-icon-off');
        expect(getComputedStyle(iconOff).width).toBe('12px');
        expect(getComputedStyle(iconOff).height).toBe('12px');
    });

    it('maintains accessible contrast between handle and icon in light and dark modes', () => {
        for (const mode of ['light', 'dark'] as const) {
            const theme = createMd3Theme({
                mode,
                primaryColor: '#093a80',
                secondaryColor: '#e2ba44',
            });
            const c = theme.md3.colors;

            // WCAG 1.4.11 non-text contrast (>= 3:1) for the off dash icon on the outline handle
            expect(
                getContrastRatio(c.surfaceContainerHighest, c.outline),
            ).toBeGreaterThanOrEqual(3);
            expect(
                getContrastRatio(c.onPrimaryContainer, c.onPrimary),
            ).toBeGreaterThanOrEqual(7);
            expect(
                getContrastRatio(c.onErrorContainer, c.onError),
            ).toBeGreaterThanOrEqual(7);
        }
    });

    it('applies semantic color roles when checked and neutral surface roles when disabled', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });

        const { container } = render(
            <ThemeProvider theme={theme}>
                <Switch
                    color="error"
                    defaultChecked
                    slotProps={{ input: { 'aria-label': 'Error switch' } }}
                />
                <Switch
                    disabled
                    defaultChecked
                    slotProps={{ input: { 'aria-label': 'Disabled on' } }}
                />
            </ThemeProvider>,
        );

        const tracks = container.querySelectorAll('.MuiSwitch-track');
        const thumbs = container.querySelectorAll('.MuiSwitch-thumb');

        expect(getComputedStyle(tracks[0]).backgroundColor).not.toBe(
            getComputedStyle(tracks[1]).backgroundColor,
        );
        expect(getComputedStyle(thumbs[0]).color).not.toBe(
            getComputedStyle(thumbs[1]).color,
        );
    });
});
