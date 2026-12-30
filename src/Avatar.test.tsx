import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import { ThemeProvider, getContrastRatio } from '@mui/material/styles';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { createMd3Theme } from './index.js';

/**
 * Letter avatars take primary / onPrimary in both modes. MUI's own default (grey with the page background as text)
 * and white initials on a status color were hard to read in dark mode, where the MD3 roles turn light.
 */
describe('Avatar', () => {
    afterEach(cleanup);

    for (const mode of ['light', 'dark'] as const) {
        it(`shows readable initials on primary in ${mode} mode, also when only the background is set`, () => {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            render(
                <ThemeProvider theme={theme}>
                    <Avatar>AB</Avatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>CD</Avatar>
                </ThemeProvider>,
            );
            for (const name of ['AB', 'CD']) {
                const style = getComputedStyle(screen.getByText(name));
                expect(style.backgroundColor).toBe(
                    hexToRgb(theme.palette.primary.main),
                );
                expect(style.color).toBe(
                    hexToRgb(theme.palette.primary.contrastText),
                );
            }
            expect(
                getContrastRatio(
                    theme.palette.primary.main,
                    theme.palette.primary.contrastText,
                ),
            ).toBeGreaterThanOrEqual(4.5);
        });

        it(`shows readable initials in every chip in ${mode} mode`, () => {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            for (const variant of ['filled', 'outlined'] as const) {
                for (const color of [
                    'default',
                    'primary',
                    'secondary',
                    'error',
                    'warning',
                    'info',
                    'success',
                ] as const) {
                    render(
                        <ThemeProvider theme={theme}>
                            <Chip
                                avatar={<Avatar>AB</Avatar>}
                                color={color}
                                label="Chip"
                                variant={variant}
                            />
                        </ThemeProvider>,
                    );
                    const style = getComputedStyle(screen.getByText('AB'));
                    expect(
                        getContrastRatio(style.color, style.backgroundColor),
                        `${variant} ${color}`,
                    ).toBeGreaterThanOrEqual(4.5);
                    cleanup();
                }
            }
        });
    }
});

function hexToRgb(hex: string): string {
    const n = parseInt(hex.replace('#', ''), 16);
    return `rgb(${String((n >> 16) & 255)}, ${String((n >> 8) & 255)}, ${String(n & 255)})`;
}
