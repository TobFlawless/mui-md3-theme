import { getContrastRatio } from '@mui/material/styles';
import { describe, expect, it } from 'vitest';
import {
    DEFAULT_MD3_SEED,
    MD3_PILL_ANIMATABLE_RADIUS,
    createMd3Theme,
    generateMd3ColorRoles,
    normalizeHexColor,
} from './index';

describe('MD3 theme utilities', () => {
    it('normalizes 3-digit and 6-digit hex colors and falls back safely', () => {
        expect(normalizeHexColor('#ABC', DEFAULT_MD3_SEED)).toBe('#aabbcc');
        expect(normalizeHexColor(' #093A80 ', DEFAULT_MD3_SEED)).toBe(
            '#093a80',
        );
        expect(normalizeHexColor('not-a-color', DEFAULT_MD3_SEED)).toBe(
            DEFAULT_MD3_SEED,
        );
        expect(normalizeHexColor(undefined, DEFAULT_MD3_SEED)).toBe(
            DEFAULT_MD3_SEED,
        );
    });

    it('generates distinct tonal surface roles for light and dark modes', () => {
        const light = generateMd3ColorRoles('#093a80', 'light', '#e2ba44');
        const dark = generateMd3ColorRoles('#093a80', 'dark', '#e2ba44');

        expect(light.brandPrimary).toBe('#093a80');
        expect(dark.brandPrimary).toBe('#093a80');
        expect(light.surface).not.toBe(dark.surface);
        expect(light.surfaceContainerLow).not.toBe(light.surfaceContainerHigh);
        expect(dark.primary).not.toBe('#093a80');
        expect(light.secondary).not.toBe(dark.secondary);
    });

    it('maintains accessible contrast on error and primary containers in both modes', () => {
        for (const mode of ['light', 'dark'] as const) {
            const roles = generateMd3ColorRoles('#093a80', mode, '#e2ba44');
            expect(
                getContrastRatio(roles.onErrorContainer, roles.errorContainer),
            ).toBeGreaterThanOrEqual(7);
            expect(
                getContrastRatio(
                    roles.onPrimaryContainer,
                    roles.primaryContainer,
                ),
            ).toBeGreaterThanOrEqual(7);
        }

        const light = generateMd3ColorRoles('#093a80', 'light', '#e2ba44');
        expect(
            getContrastRatio(light.error, light.errorContainer),
        ).toBeGreaterThanOrEqual(4.5);
    });

    it('creates a MUI theme populated with md3 tokens and palette mappings', () => {
        const theme = createMd3Theme({
            mode: 'dark',
            primaryColor: '#093a80',
            secondaryColor: '#e2ba44',
        });

        expect(theme.palette.mode).toBe('dark');
        expect(theme.md3.colors.brandPrimary).toBe('#093a80');
        expect(theme.palette.primary.main).toBe(theme.md3.colors.primary);
        expect(theme.palette.background.default).toBe(theme.md3.colors.surface);
        expect(theme.palette.background.paper).toBe(
            theme.md3.colors.surfaceContainerLow,
        );
        expect(theme.shape.borderRadius).toBe(12);
    });

    it('supports appBarVariant and custom ThemeOptions overrides', () => {
        const surfaceTheme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
            appBarVariant: 'surface',
            overrides: {
                shape: { borderRadius: 16 },
            },
        });
        const brandTheme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
            appBarVariant: 'brand',
        });

        expect(surfaceTheme.shape.borderRadius).toBe(16);
        const surfaceAppBar = surfaceTheme.components?.MuiAppBar?.styleOverrides
            ?.root as Record<string, unknown>;
        const brandAppBar = brandTheme.components?.MuiAppBar?.styleOverrides
            ?.root as Record<string, unknown>;
        expect(surfaceAppBar.backgroundColor).toBe(
            surfaceTheme.md3.colors.surfaceContainer,
        );
        expect(brandAppBar.backgroundColor).toBe('#093a80');
        expect(surfaceTheme.md3.motion.spatial.fast.duration).toBeGreaterThan(
            0,
        );
        expect(surfaceTheme.md3.motion.effects.default.css).toContain('ms');
    });

    it('gives dialogs 28px corners, except full-screen ones, and keeps them inside the visible area on phones', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const paper = theme.components?.MuiDialog?.styleOverrides
            ?.paper as Record<string, unknown>;

        expect(paper.borderRadius).toBe(28);
        expect(paper['&.MuiDialog-paperFullScreen']).toEqual({
            borderRadius: 0,
            border: 'none',
        });
        expect(JSON.stringify(paper['@media (max-width:599.95px)'])).toContain(
            '--tss-vv-height',
        );
    });

    it('lifts only bottom drawers above the on-screen keyboard', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const paper = theme.components?.MuiDrawer?.styleOverrides
            ?.paper as unknown as (props: {
            ownerState: { anchor: string };
        }) => Record<string, unknown>;
        const keyboardOpen = 'html[data-tss-keyboard="open"] &';

        expect(paper({ ownerState: { anchor: 'bottom' } })).toHaveProperty(
            [keyboardOpen],
            {
                bottom: 'calc(100% - var(--tss-vv-top, 0px) - var(--tss-vv-height, 100%))',
                maxHeight: 'var(--tss-vv-height, 100%)',
            },
        );
        expect(paper({ ownerState: { anchor: 'left' } })).not.toHaveProperty([
            keyboardOpen,
        ]);
    });

    it('uses animatable pill radii (not 9999px) on buttons and toggle buttons so press morphing interpolates smoothly', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });

        const buttonRoot = theme.components?.MuiButton?.styleOverrides
            ?.root as Record<string, unknown>;
        const toggleRoot = theme.components?.MuiToggleButton?.styleOverrides
            ?.root as Record<string, unknown>;

        expect(buttonRoot.borderRadius).toBe(MD3_PILL_ANIMATABLE_RADIUS);
        expect(toggleRoot.borderRadius).toBe(MD3_PILL_ANIMATABLE_RADIUS);
        expect(MD3_PILL_ANIMATABLE_RADIUS).toBeLessThanOrEqual(48);
    });

    it('gives MUI X Pickers inputs the same MD3 surface background and outline styling as standard inputs', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });

        const outlinedRoot = theme.components?.MuiOutlinedInput?.styleOverrides
            ?.root as Record<string, unknown>;
        const componentsMap = theme.components as Record<
            string,
            { styleOverrides?: { root?: Record<string, unknown> } }
        >;
        const pickersOutlinedRoot =
            componentsMap.MuiPickersOutlinedInput?.styleOverrides?.root;

        expect(pickersOutlinedRoot?.backgroundColor).toBe(
            outlinedRoot.backgroundColor,
        );
        expect(pickersOutlinedRoot?.borderRadius).toBe(
            outlinedRoot.borderRadius,
        );
    });

    it('keeps accessible contrast on palette dark hover colors in both light and dark modes', () => {
        for (const mode of ['light', 'dark'] as const) {
            const theme = createMd3Theme({
                mode,
                primaryColor: '#093a80',
                secondaryColor: '#e2ba44',
            });

            for (const key of [
                'primary',
                'secondary',
                'error',
                'warning',
                'success',
                'info',
            ] as const) {
                const entry = theme.palette[key];
                expect(
                    getContrastRatio(entry.contrastText, entry.dark),
                ).toBeGreaterThanOrEqual(4.5);
            }
        }
    });

    it('hides label text on centered loading tonal buttons so text does not overlap the spinner', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });

        const tonalVariant = theme.components?.MuiButton?.variants?.find(
            (v) =>
                typeof v.props === 'object' &&
                v.props !== null &&
                'variant' in v.props &&
                v.props.variant === 'tonal' &&
                !('color' in v.props),
        );
        const tonalStyle = tonalVariant?.style as Record<
            string,
            Record<string, unknown>
        >;

        expect(
            tonalStyle?.['&.MuiButton-loading.MuiButton-loadingPositionCenter']
                ?.color,
        ).toBe('transparent');
    });

    it('keeps the border of colored outlined chips in their own color and outlines only neutral chips', () => {
        for (const mode of ['light', 'dark'] as const) {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            const outlined = theme.components?.MuiChip?.styleOverrides
                ?.outlined as (props: {
                ownerState: { color?: string };
                theme: typeof theme;
            }) => { borderColor?: string };

            expect(
                outlined({ ownerState: { color: 'default' }, theme })
                    .borderColor,
            ).toBe(theme.md3.colors.outline);
            expect(outlined({ ownerState: {}, theme }).borderColor).toBe(
                theme.md3.colors.outline,
            );
            for (const color of ['error', 'warning', 'primary', 'success']) {
                expect(
                    outlined({ ownerState: { color }, theme }).borderColor,
                ).toBeUndefined();
            }
        }
    });

    it('draws native scrollbars on the surface they scroll instead of a light browser track', () => {
        for (const mode of ['light', 'dark'] as const) {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            const overrides = theme.components?.MuiCssBaseline
                ?.styleOverrides as {
                html: { scrollbarColor: string };
            };

            expect(overrides.html.scrollbarColor).toBe(
                `${theme.md3.colors.outline} transparent`,
            );
        }
    });

    it('gives every status color MD3 roles with accessible contrast in both modes', () => {
        for (const mode of ['light', 'dark'] as const) {
            const roles = generateMd3ColorRoles('#093a80', mode, '#e2ba44');
            for (const key of [
                'error',
                'warning',
                'success',
                'info',
            ] as const) {
                const cap = (key[0].toUpperCase() + key.slice(1)) as Capitalize<
                    typeof key
                >;
                expect(
                    getContrastRatio(roles[`on${cap}`], roles[key]),
                ).toBeGreaterThanOrEqual(4.5);
                expect(
                    getContrastRatio(
                        roles[`on${cap}Container`],
                        roles[`${key}Container`],
                    ),
                ).toBeGreaterThanOrEqual(7);
            }
            // Status colors stay apart from each other.
            expect(roles.warning).not.toBe(roles.error);
            expect(roles.success).not.toBe(roles.warning);
        }
    });

    it('uses the primary roles for info unless an info seed is given, and accepts custom status seeds', () => {
        const roles = generateMd3ColorRoles('#093a80', 'light');
        expect(roles.info).toBe(roles.primary);
        expect(roles.infoContainer).toBe(roles.primaryContainer);

        const custom = generateMd3ColorRoles('#093a80', 'light', undefined, {
            warning: '#ef6c00',
            success: '#00897b',
            info: '#0288d1',
        });
        expect(custom.warning).not.toBe(roles.warning);
        expect(custom.success).not.toBe(roles.success);
        expect(custom.info).not.toBe(roles.primary);
    });

    it('styles alerts of every severity with the same MD3 rule in both modes', () => {
        for (const mode of ['light', 'dark'] as const) {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            const c = theme.md3.colors;
            const root = theme.components?.MuiAlert?.styleOverrides
                ?.root as (props: {
                ownerState: {
                    severity?: string;
                    variant?: string;
                    color?: string;
                };
            }) => Record<string, unknown> & {
                '& .MuiAlert-icon'?: { color: string };
            };

            for (const key of [
                'error',
                'warning',
                'success',
                'info',
            ] as const) {
                const cap = (key[0].toUpperCase() + key.slice(1)) as Capitalize<
                    typeof key
                >;
                const standard = root({
                    ownerState: { severity: key, variant: 'standard' },
                });
                expect(standard.backgroundColor).toBe(c[`${key}Container`]);
                expect(standard.color).toBe(c[`on${cap}Container`]);

                const filled = root({
                    ownerState: { severity: key, variant: 'filled' },
                });
                expect(filled.backgroundColor).toBe(c[key]);
                expect(filled.color).toBe(c[`on${cap}`]);
                expect(filled['& .MuiAlert-icon']?.color).toBe(c[`on${cap}`]);

                const outlined = root({
                    ownerState: { severity: key, variant: 'outlined' },
                });
                expect(outlined.borderColor).toBe(c[key]);
                expect(outlined.color).toBe(c.onSurface);
            }

            // The color prop wins over severity, as in MUI.
            expect(
                root({
                    ownerState: {
                        severity: 'error',
                        color: 'warning',
                        variant: 'filled',
                    },
                }).backgroundColor,
            ).toBe(c.warning);
            expect(theme.palette.warning.main).toBe(c.warning);
            expect(theme.palette.success.contrastText).toBe(c.onSuccess);
        }
    });

    it('keeps text selection visibly distinct on info/primary containers and filled alerts in both modes', () => {
        for (const mode of ['light', 'dark'] as const) {
            const theme = createMd3Theme({ mode, primaryColor: '#093a80' });
            const c = theme.md3.colors;
            const cssOverrides = theme.components?.MuiCssBaseline
                ?.styleOverrides as {
                '::selection': { backgroundColor: string; color: string };
            };
            const selection = cssOverrides['::selection'];

            expect(selection.backgroundColor).toBe(c.primary);
            expect(selection.color).toBe(c.onPrimary);
            expect(
                getContrastRatio(selection.color, selection.backgroundColor),
            ).toBeGreaterThanOrEqual(4.5);
            expect(
                getContrastRatio(selection.backgroundColor, c.infoContainer),
            ).toBeGreaterThanOrEqual(3);
            expect(
                getContrastRatio(selection.backgroundColor, c.primaryContainer),
            ).toBeGreaterThanOrEqual(3);

            const root = theme.components?.MuiAlert?.styleOverrides
                ?.root as (props: {
                ownerState: {
                    severity?: string;
                    variant?: string;
                };
            }) => Record<string, unknown>;

            for (const key of [
                'error',
                'warning',
                'success',
                'info',
            ] as const) {
                const cap = (key[0].toUpperCase() + key.slice(1)) as Capitalize<
                    typeof key
                >;
                const filled = root({
                    ownerState: { severity: key, variant: 'filled' },
                });
                const filledSelection = filled[
                    '&::selection, & ::selection'
                ] as {
                    backgroundColor: string;
                    color: string;
                };
                expect(filledSelection.backgroundColor).toBe(
                    c[`${key}Container`],
                );
                expect(filledSelection.color).toBe(c[`on${cap}Container`]);
                expect(
                    getContrastRatio(filledSelection.backgroundColor, c[key]),
                ).toBeGreaterThanOrEqual(3);
            }
        }
    });

    it('centers the LinearProgress stop indicator concentrically in the trailing cap, matches color, and hides at 100%', () => {
        const theme = createMd3Theme({ mode: 'dark', primaryColor: '#093a80' });
        const root = theme.components?.MuiLinearProgress?.styleOverrides
            ?.root as (props: {
            ownerState: {
                variant?: string;
                value?: number;
                color?: string;
            };
        }) => Record<string, unknown>;

        const partial = root({
            ownerState: {
                variant: 'determinate',
                value: 60,
                color: 'success',
            },
        });
        const after = partial['&::after'] as Record<string, unknown>;
        expect(after).toBeDefined();
        expect(after.height).toBe('100%');
        expect(after.aspectRatio).toBe('1 / 1');
        expect(after.insetInlineEnd).toBe(0);
        expect(String(after.backgroundImage)).toContain(
            theme.md3.colors.success,
        );

        const complete = root({
            ownerState: { variant: 'determinate', value: 100 },
        });
        expect(complete['&::after']).toBeUndefined();

        const indeterminate = root({
            ownerState: { variant: 'indeterminate' },
        });
        expect(indeterminate['&::after']).toBeUndefined();
    });

    it('aligns Slider 0% and 100% thumb and stop indicators at the exact 16dp pill endcap centers', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const root = theme.components?.MuiSlider?.styleOverrides
            ?.root as Record<string, unknown>;
        const mark = theme.components?.MuiSlider?.styleOverrides
            ?.mark as Record<string, unknown>;
        const rail = theme.components?.MuiSlider?.styleOverrides
            ?.rail as (props: {
            ownerState: { marks?: boolean; orientation?: string };
        }) => Record<string, unknown>;

        expect(root.width).toBe('calc(100% - 16px)');
        expect(root.marginInline).toBe(8);
        expect(mark.transform).toBe('translate(-50%, -50%)');

        const continuousRail = rail({
            ownerState: { marks: false, orientation: 'horizontal' },
        });
        expect(continuousRail.left).toBe(-8);
        expect(continuousRail.width).toBe('calc(100% + 16px)');
        expect(continuousRail['&::after']).toBeDefined();
        expect(
            rail({ ownerState: { marks: true, orientation: 'horizontal' } })[
                '&::after'
            ],
        ).toBeUndefined();
    });

    it('distributes MultiSectionDigitalClock sections evenly and compacts picker action bars for 24h TimePicker', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const components = theme.components as Record<
            string,
            { styleOverrides?: Record<string, Record<string, unknown>> }
        >;

        const sectionRoot =
            components.MuiMultiSectionDigitalClockSection?.styleOverrides?.root;
        const sectionItem =
            components.MuiMultiSectionDigitalClockSection?.styleOverrides?.item;
        const actionBar =
            components.MuiPickersLayout?.styleOverrides?.actionBar;

        expect(sectionRoot?.flex).toBe('1 1 0');
        expect(sectionRoot?.width).toBe('auto');
        expect(sectionRoot?.minWidth).toBe(64);
        expect(sectionItem?.width).toBe('calc(100% - 8px)');
        expect(actionBar?.padding).toBe('8px 12px');
    });

    it('optically centers default MuiChip labels with descender-safe padding', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const chipLabel = theme.components?.MuiChip?.styleOverrides
            ?.label as Record<string, unknown>;

        expect(chipLabel.paddingBlock).toBe(4);
        expect(chipLabel.textBoxTrim).toBe('trim-both');
        expect(chipLabel.textBoxEdge).toBe('cap alphabetic');
    });

    it('maps MUI Button sizes cleanly onto the MD3 height scale (32/36/40/56/96dp)', () => {
        const theme = createMd3Theme({
            mode: 'light',
            primaryColor: '#093a80',
        });
        const overrides = theme.components?.MuiButton?.styleOverrides as Record<
            string,
            Record<string, unknown>
        >;
        const variants = theme.components?.MuiButton?.variants ?? [];

        const xs = variants.find(
            (v) =>
                typeof v.props === 'object' &&
                'size' in v.props &&
                v.props.size === 'xs',
        )?.style as Record<string, unknown>;
        const xl = variants.find(
            (v) =>
                typeof v.props === 'object' &&
                'size' in v.props &&
                v.props.size === 'xl',
        )?.style as Record<string, unknown>;

        expect(xs.minHeight).toBe(32);
        expect(overrides.sizeSmall.minHeight).toBe(36);
        expect(overrides.sizeMedium.minHeight).toBe(40);
        expect(overrides.sizeLarge.minHeight).toBe(56);
        expect(xl.minHeight).toBe(96);
    });
});
