import { ThemeProvider } from '@mui/material/styles';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
    Md3FabMenu,
    Md3FilterChip,
    Md3NavigationRail,
    Md3NavigationRailItem,
    createMd3Theme,
} from './index.js';

/** Browsers do not let `<button>` inherit the font, so each one has to set it. */
describe('MD3 button fonts', () => {
    it('uses the theme font in filter chips, FAB menus and the navigation rail', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        render(
            <ThemeProvider theme={theme}>
                <Md3FilterChip label="Open" selected={false} />
                <Md3FabMenu
                    aria-label="Actions"
                    defaultOpen
                    items={[
                        {
                            id: 'new',
                            label: 'New',
                            icon: null,
                            onClick: () => {},
                        },
                    ]}
                />
                <Md3NavigationRail>
                    <Md3NavigationRailItem label="Home" icon={null} />
                </Md3NavigationRail>
            </ThemeProvider>,
        );

        for (const label of ['Open', 'New', 'Home']) {
            const button = screen.getAllByText(label)[0].closest('button');
            expect(button).not.toBeNull();
            // jsdom drops the quotes around font names.
            expect(getComputedStyle(button!).fontFamily).toBe(
                theme.typography.fontFamily?.replaceAll('"', ''),
            );
        }
    });
});
