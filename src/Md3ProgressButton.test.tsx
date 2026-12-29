import { ThemeProvider } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Md3ProgressButton, createMd3Theme } from './index.js';

describe('Md3ProgressButton', () => {
    it('renders tonal-to-filled progress without unmounting the button at 100%', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const { rerender } = render(
            <ThemeProvider theme={theme}>
                <Md3ProgressButton progress={45} progressMode="tonal-to-filled">
                    Auto-Confirm
                </Md3ProgressButton>
            </ThemeProvider>,
        );

        const buttonBefore = screen.getByRole('button', {
            name: 'Auto-Confirm',
        });

        rerender(
            <ThemeProvider theme={theme}>
                <Md3ProgressButton
                    progress={100}
                    progressMode="tonal-to-filled"
                >
                    Auto-Confirm
                </Md3ProgressButton>
            </ThemeProvider>,
        );

        expect(screen.getByRole('button', { name: 'Auto-Confirm' })).toBe(
            buttonBefore,
        );
    });

    it('supports disabled-to-filled safety delay mode', () => {
        const theme = createMd3Theme({ mode: 'dark', primaryColor: '#093a80' });
        const { rerender } = render(
            <ThemeProvider theme={theme}>
                <Md3ProgressButton
                    progress={50}
                    progressMode="disabled-to-filled"
                    color="error"
                    disabled
                >
                    Löschen
                </Md3ProgressButton>
            </ThemeProvider>,
        );

        const button = screen.getByRole('button', { name: 'Löschen' });
        expect(button).toBeDisabled();

        rerender(
            <ThemeProvider theme={theme}>
                <Md3ProgressButton
                    progress={100}
                    progressMode="disabled-to-filled"
                    color="error"
                    disabled={false}
                >
                    Löschen
                </Md3ProgressButton>
            </ThemeProvider>,
        );

        expect(button).not.toBeDisabled();
    });
});
