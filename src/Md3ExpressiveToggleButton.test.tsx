import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider } from '@mui/material/styles';
import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { Md3ExpressiveToggleButton, createMd3Theme } from './index';

function ControlledGroup() {
    const [value, setValue] = useState('list');
    const theme = createMd3Theme({ mode: 'light', primaryColor: '#093a80' });

    return (
        <ThemeProvider theme={theme}>
            <ToggleButtonGroup
                value={value}
                exclusive
                onChange={(_e, next: string | null) => {
                    if (next) setValue(next);
                }}
            >
                <Md3ExpressiveToggleButton
                    value="list"
                    icon={<span data-testid="icon-list">L</span>}
                    label="Liste"
                />
                <Md3ExpressiveToggleButton
                    value="cards"
                    icon={<span data-testid="icon-cards">C</span>}
                    label="Karten"
                />
                <Md3ExpressiveToggleButton
                    value="table"
                    icon={<span data-testid="icon-table">T</span>}
                    label="Tabelle"
                />
            </ToggleButtonGroup>
        </ThemeProvider>
    );
}

describe('Md3ExpressiveToggleButton', () => {
    it('preserves button DOM nodes across selection changes so CSS transitions never reset or flicker', () => {
        render(<ControlledGroup />);

        const listButton = screen.getByRole('button', { name: 'Liste' });
        const cardsButton = screen.getByRole('button', { name: 'Karten' });

        expect(listButton).toHaveAttribute('aria-pressed', 'true');
        expect(listButton).toHaveClass('Mui-selected');
        expect(cardsButton).toHaveAttribute('aria-pressed', 'false');
        expect(cardsButton).not.toHaveClass('Mui-selected');

        fireEvent.click(cardsButton);

        expect(screen.getByRole('button', { name: 'Liste' })).toBe(listButton);
        expect(screen.getByRole('button', { name: 'Karten' })).toBe(
            cardsButton,
        );
        expect(cardsButton).toHaveAttribute('aria-pressed', 'true');
        expect(cardsButton).toHaveClass('Mui-selected');
        expect(listButton).toHaveAttribute('aria-pressed', 'false');
        expect(listButton).not.toHaveClass('Mui-selected');
    });

    it('preserves DOM identity when used standalone with toggled selected prop', () => {
        const theme = createMd3Theme({ mode: 'dark', primaryColor: '#093a80' });
        const { rerender } = render(
            <ThemeProvider theme={theme}>
                <Md3ExpressiveToggleButton
                    value="solo"
                    selected={false}
                    icon={<span>S</span>}
                    label="Solo"
                />
            </ThemeProvider>,
        );

        const buttonBefore = screen.getByRole('button', { name: 'Solo' });
        expect(buttonBefore).toHaveAttribute('aria-pressed', 'false');

        rerender(
            <ThemeProvider theme={theme}>
                <Md3ExpressiveToggleButton
                    value="solo"
                    selected
                    icon={<span>S</span>}
                    label="Solo"
                />
            </ThemeProvider>,
        );

        const buttonAfter = screen.getByRole('button', { name: 'Solo' });
        expect(buttonAfter).toBe(buttonBefore);
        expect(buttonAfter).toHaveAttribute('aria-pressed', 'true');
    });
});
