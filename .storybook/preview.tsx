import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Preview } from '@storybook/react-vite';
import { useMemo } from 'react';
import { createMd3Theme, type Md3AppBarVariant } from '../src/index.js';
import {
    DEFAULT_THEME_PRESET,
    STORYBOOK_THEME_PRESETS,
    resolveThemePreset,
} from './themePresets.js';

const preview: Preview = {
    globalTypes: {
        themeEngine: {
            description: 'Compare MD3 theme against stock MUI v9 defaults',
            toolbar: {
                title: 'Style',
                icon: 'contrast',
                items: [
                    { value: 'md3', title: 'MD3 Theme' },
                    { value: 'mui', title: 'Default MUI' },
                ],
                dynamicTitle: true,
            },
        },
        colorMode: {
            description: 'Color scheme',
            toolbar: {
                title: 'Mode',
                icon: 'mirror',
                items: [
                    { value: 'light', title: 'Light' },
                    { value: 'dark', title: 'Dark' },
                ],
                dynamicTitle: true,
            },
        },
        seedColor: {
            description: 'Brand theme preset',
            toolbar: {
                title: 'Theme',
                icon: 'paintbrush',
                items: STORYBOOK_THEME_PRESETS.map((preset) => ({
                    value: preset.id,
                    title: preset.title,
                })),
                dynamicTitle: true,
            },
        },
        appBarVariant: {
            description: 'AppBar chrome variant',
            toolbar: {
                title: 'AppBar',
                icon: 'browser',
                items: [
                    { value: 'surface', title: 'Surface (MD3)' },
                    { value: 'brand', title: 'Brand' },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: {
        themeEngine: 'md3',
        colorMode: 'light',
        seedColor: DEFAULT_THEME_PRESET.id,
        appBarVariant: 'surface',
    },
    decorators: [
        (Story, context) => {
            const engine =
                context.globals.themeEngine === 'mui' ? 'mui' : 'md3';
            const mode =
                context.globals.colorMode === 'dark' ? 'dark' : 'light';
            const preset = resolveThemePreset(context.globals.seedColor);
            const appBarVariant: Md3AppBarVariant =
                context.globals.appBarVariant === 'brand' ? 'brand' : 'surface';

            const theme = useMemo(
                () =>
                    engine === 'mui'
                        ? createTheme({
                              palette: {
                                  mode,
                                  primary: { main: preset.primaryColor },
                                  ...(preset.secondaryColor
                                      ? {
                                            secondary: {
                                                main: preset.secondaryColor,
                                            },
                                        }
                                      : {}),
                              },
                          })
                        : createMd3Theme({
                              mode,
                              primaryColor: preset.primaryColor,
                              secondaryColor: preset.secondaryColor,
                              appBarVariant,
                          }),
                [
                    engine,
                    mode,
                    preset.primaryColor,
                    preset.secondaryColor,
                    appBarVariant,
                ],
            );

            return (
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <Box
                        sx={{
                            minHeight: '100vh',
                            bgcolor:
                                theme.md3?.colors.surface ??
                                theme.palette.background.default,
                            color:
                                theme.md3?.colors.onSurface ??
                                theme.palette.text.primary,
                            p: 3,
                        }}
                    >
                        <Story />
                    </Box>
                </ThemeProvider>
            );
        },
    ],
    parameters: {
        layout: 'fullscreen',
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;
