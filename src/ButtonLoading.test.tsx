import Button from '@mui/material/Button';
import { ThemeProvider } from '@mui/material/styles';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { MD3_LOADING_DELAY_MS, createMd3Theme } from './index.js';

/**
 * Apps set `loading` while a click is handled. MUI disables a loading button, and with the disabled look a filled
 * button flashed for the length of every request (in dark mode the label seemed to turn white). A loading button
 * keeps its colors and shows the progress only once the request takes longer than MD3_LOADING_DELAY_MS.
 */
describe('Button loading', () => {
    afterEach(cleanup);
    // Computed styles write durations in seconds
    const delay = `${String(MD3_LOADING_DELAY_MS / 1000)}s`;

    for (const mode of ['light', 'dark'] as const) {
        it(`keeps the filled colors while loading and delays the progress in ${mode} mode`, () => {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            const { rerender } = render(
                <ThemeProvider theme={theme}>
                    <Button variant="contained">Speichern</Button>
                </ThemeProvider>,
            );
            const idle = getComputedStyle(screen.getByRole('button'));
            const idleColors = [idle.backgroundColor, idle.color];

            rerender(
                <ThemeProvider theme={theme}>
                    <Button variant="contained" loading>
                        Speichern
                    </Button>
                </ThemeProvider>,
            );
            const button = screen.getByRole('button');
            const loading = getComputedStyle(button);

            expect(button).toBeDisabled();
            expect(loading.backgroundColor).toBe(idleColors[0]);
            // The label fades out only after the delay, the spinner fades in after it, both in the label color
            expect(loading.transition).toMatch(
                new RegExp(`(^|, )color [^)]*\\) ${delay}`),
            );
            const indicator = getComputedStyle(
                button.querySelector('.MuiButton-loadingIndicator') as Element,
            );
            expect(indicator.color).toBe(idleColors[1]);
            expect(indicator.animation).toContain(delay);
        });
    }

    for (const mode of ['light', 'dark'] as const) {
        for (const variant of ['contained', 'outlined', 'text'] as const) {
            it(`keeps the inherited color of a loading ${variant} button in ${mode} mode`, () => {
                const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
                const ui = (loading: boolean) => (
                    <ThemeProvider theme={theme}>
                        <div style={{ color: 'rgb(1, 2, 3)' }}>
                            <Button
                                variant={variant}
                                color="inherit"
                                loading={loading}
                            >
                                Zurückziehen
                            </Button>
                        </div>
                    </ThemeProvider>
                );
                const { rerender } = render(ui(false));
                const idleBackground = getComputedStyle(
                    screen.getByRole('button'),
                ).backgroundColor;

                rerender(ui(true));
                const button = screen.getByRole('button');
                expect(getComputedStyle(button).backgroundColor).toBe(
                    idleBackground,
                );
                expect(
                    getComputedStyle(
                        button.querySelector(
                            '.MuiButton-loadingIndicator',
                        ) as Element,
                    ).color,
                ).toBe('rgb(1, 2, 3)');
            });
        }
    }

    it('still shows a disabled button as disabled', () => {
        const theme = createMd3Theme({ mode: 'dark', primaryColor: '#093a80' });
        render(
            <ThemeProvider theme={theme}>
                <Button variant="contained">Aktiv</Button>
                <Button variant="contained" disabled>
                    Gesperrt
                </Button>
            </ThemeProvider>,
        );
        const active = getComputedStyle(
            screen.getByRole('button', { name: 'Aktiv' }),
        );
        const disabled = getComputedStyle(
            screen.getByRole('button', { name: 'Gesperrt' }),
        );
        expect(disabled.backgroundColor).not.toBe(active.backgroundColor);
    });
});
