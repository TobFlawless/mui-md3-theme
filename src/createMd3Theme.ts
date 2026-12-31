import type { PaletteMode } from '@mui/material';
import {
    alpha,
    createTheme,
    darken,
    keyframes,
    responsiveFontSizes,
    type Components,
    type Shadows,
    type Theme,
    type ThemeOptions,
} from '@mui/material/styles';
import { Md3SwitchBaseSlot, Md3SwitchThumbSlot } from './Md3SwitchSlots.js';
import {
    MD3_LOADING_DELAY_MS,
    MD3_MOTION,
    MD3_PILL_ANIMATABLE_RADIUS,
    MD3_SHAPE,
    generateMd3ColorRoles,
    type Md3ColorRoles,
    type Md3MotionTokens,
    type Md3ShapeTokens,
    type Md3StatusSeeds,
} from './md3Tokens.js';

export interface Md3ThemeTokens {
    colors: Md3ColorRoles;
    shape: Md3ShapeTokens;
    motion: Md3MotionTokens;
}

export type Md3Theme = Theme & {
    md3: Md3ThemeTokens;
};

declare module '@mui/material/styles' {
    interface Theme {
        md3?: Md3ThemeTokens;
    }
    interface ThemeOptions {
        md3?: Md3ThemeTokens;
    }
}

declare module '@mui/material/Button' {
    interface ButtonPropsVariantOverrides {
        tonal: true;
        elevated: true;
    }
    interface ButtonPropsSizeOverrides {
        xs: true;
        xl: true;
    }
}

declare module '@mui/material/Paper' {
    interface PaperPropsVariantOverrides {
        filled: true;
    }
}

declare module '@mui/material/Switch' {
    interface SwitchProps {
        /**
         * If `true`, hides the MD3 check / dash icons inside the switch handle
         * and uses the smaller unselected handle (16px medium / 12px small).
         * @default false
         */
        hideIcons?: boolean;
    }
}

export type Md3AppBarVariant = 'surface' | 'brand';

export interface CreateMd3ThemeOptions {
    mode: PaletteMode;
    primaryColor: string;
    secondaryColor?: string;
    /**
     * `'surface'` follows strict MD3 (tonal surface chrome with onSurface text).
     * `'brand'` keeps light-mode AppBar on the tenant's primary brand color for white logos.
     * @default 'surface'
     */
    appBarVariant?: Md3AppBarVariant;
    /**
     * Seeds for warning, success and info. Defaults: amber, green, and the primary roles for info.
     * Every status color gets the MD3 roles color/onColor/container/onContainer.
     */
    statusColors?: Md3StatusSeeds;
    /** Optional app-specific MUI ThemeOptions merged on top of the MD3 theme. */
    overrides?: ThemeOptions;
}

type Md3Severity = 'error' | 'warning' | 'success' | 'info';

interface Md3SeverityRoles {
    color: string;
    onColor: string;
    container: string;
    onContainer: string;
}

function severityRoles(
    colors: Md3ColorRoles,
): Record<Md3Severity, Md3SeverityRoles> {
    return {
        error: {
            color: colors.error,
            onColor: colors.onError,
            container: colors.errorContainer,
            onContainer: colors.onErrorContainer,
        },
        warning: {
            color: colors.warning,
            onColor: colors.onWarning,
            container: colors.warningContainer,
            onContainer: colors.onWarningContainer,
        },
        success: {
            color: colors.success,
            onColor: colors.onSuccess,
            container: colors.successContainer,
            onContainer: colors.onSuccessContainer,
        },
        info: {
            color: colors.info,
            onColor: colors.onInfo,
            container: colors.infoContainer,
            onContainer: colors.onInfoContainer,
        },
    };
}

interface Md3SwitchColorRoles {
    track: string;
    handle: string;
    hoverHandle: string;
    icon: string;
}

function switchColorRoles(
    colors: Md3ColorRoles,
    color: string | undefined,
): Md3SwitchColorRoles {
    switch (color) {
        case 'secondary':
            return {
                track: colors.secondary,
                handle: colors.onSecondary,
                hoverHandle: colors.secondaryContainer,
                icon: colors.onSecondaryContainer,
            };
        case 'error':
            return {
                track: colors.error,
                handle: colors.onError,
                hoverHandle: colors.errorContainer,
                icon: colors.onErrorContainer,
            };
        case 'warning':
            return {
                track: colors.warning,
                handle: colors.onWarning,
                hoverHandle: colors.warningContainer,
                icon: colors.onWarningContainer,
            };
        case 'success':
            return {
                track: colors.success,
                handle: colors.onSuccess,
                hoverHandle: colors.successContainer,
                icon: colors.onSuccessContainer,
            };
        case 'info':
            return {
                track: colors.info,
                handle: colors.onInfo,
                hoverHandle: colors.infoContainer,
                icon: colors.onInfoContainer,
            };
        default:
            return {
                track: colors.primary,
                handle: colors.onPrimary,
                hoverHandle: colors.primaryContainer,
                icon: colors.onPrimaryContainer,
            };
    }
}

function buildMd3Shadows(shadowColor: string, isDark: boolean): Shadows {
    const keyOpacity = isDark ? 0.42 : 0.14;
    const ambientOpacity = isDark ? 0.28 : 0.08;
    const k = (mult: number) =>
        alpha(shadowColor, Math.min(1, keyOpacity * mult));
    const a = (mult: number) =>
        alpha(shadowColor, Math.min(1, ambientOpacity * mult));

    const level1 = `0 1px 2px 0 ${k(1)}, 0 1px 3px 1px ${a(1.2)}`;
    const level2 = `0 1px 2px 0 ${k(1.1)}, 0 2px 6px 2px ${a(1.3)}`;
    const level3 = `0 2px 6px 0 ${k(1.1)}, 0 4px 12px 3px ${a(1.4)}`;
    const level4 = `0 4px 10px 0 ${k(1.15)}, 0 6px 16px 4px ${a(1.45)}`;
    const level5 = `0 6px 14px 0 ${k(1.2)}, 0 8px 22px 6px ${a(1.5)}`;

    return [
        'none',
        level1,
        level1,
        level2,
        level2,
        level2,
        level3,
        level3,
        level3,
        level3,
        level4,
        level4,
        level4,
        level4,
        level4,
        level4,
        level5,
        level5,
        level5,
        level5,
        level5,
        level5,
        level5,
        level5,
        level5,
    ];
}

const loadingFadeIn = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

/** The colors a button of this variant and color has when it is enabled, kept while it is loading. */
function loadingColors(
    theme: Theme,
    variant: string | undefined,
    color: string | undefined,
): {
    color: string;
    backgroundColor: string;
    borderColor?: string;
    boxShadow: string;
} {
    const md3 = (theme as Md3Theme).md3.colors;
    if (color === 'inherit' && variant !== 'tonal') {
        return {
            color: 'inherit',
            backgroundColor:
                variant === 'contained'
                    ? 'var(--variant-containedBg)'
                    : 'transparent',
            boxShadow: 'none',
            ...(variant === 'outlined' ? { borderColor: md3.outline } : {}),
        };
    }
    const palette =
        color && color in theme.palette
            ? (theme.palette[color as 'primary'] as {
                  main: string;
                  contrastText: string;
              })
            : theme.palette.primary;
    if (variant === 'contained') {
        return {
            color: palette.contrastText,
            backgroundColor: palette.main,
            boxShadow: 'none',
        };
    }
    if (variant === 'elevated') {
        return {
            color: md3.primary,
            backgroundColor: md3.surfaceContainerLow,
            boxShadow: theme.shadows[1],
        };
    }
    if (variant === 'tonal') {
        const [bg, fg] =
            color === 'primary'
                ? [md3.primaryContainer, md3.onPrimaryContainer]
                : color === 'error'
                  ? [md3.errorContainer, md3.onErrorContainer]
                  : [md3.secondaryContainer, md3.onSecondaryContainer];
        return { color: fg, backgroundColor: bg, boxShadow: 'none' };
    }
    return {
        color: palette.main,
        backgroundColor: 'transparent',
        boxShadow: 'none',
        ...(variant === 'outlined'
            ? {
                  borderColor:
                      color === 'error' ? alpha(md3.error, 0.6) : md3.outline,
              }
            : {}),
    };
}

export function createMd3Theme({
    mode,
    primaryColor,
    secondaryColor,
    appBarVariant = 'surface',
    statusColors,
    overrides,
}: CreateMd3ThemeOptions): Md3Theme {
    const isDark = mode === 'dark';
    const colors = generateMd3ColorRoles(
        primaryColor,
        mode,
        secondaryColor,
        statusColors,
    );
    const severities = severityRoles(colors);
    const statusPalette = (roles: Md3SeverityRoles) => ({
        main: roles.color,
        light: roles.container,
        dark: darken(roles.color, isDark ? 0.12 : 0.15),
        contrastText: roles.onColor,
    });
    const md3: Md3ThemeTokens = {
        colors,
        shape: MD3_SHAPE,
        motion: MD3_MOTION,
    };

    // Optional @mui/x-date-pickers overrides kept structurally typed so consumers
    // without @mui/x-date-pickers installed compile with zero missing-module errors.
    const pickerComponents = {
        MuiPickersOutlinedInput: {
            styleOverrides: {
                root: {
                    borderRadius: MD3_SHAPE.medium,
                    backgroundColor: colors.surfaceContainerLowest,
                    '& .MuiPickersOutlinedInput-notchedOutline': {
                        borderColor: colors.outline,
                        transition: `border-color ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.standard}`,
                    },
                    '&:hover:not(.Mui-disabled, .Mui-error) .MuiPickersOutlinedInput-notchedOutline':
                        {
                            borderColor: colors.onSurface,
                        },
                    '&.Mui-focused:not(.Mui-error) .MuiPickersOutlinedInput-notchedOutline':
                        {
                            borderColor: colors.primary,
                            borderWidth: 2,
                        },
                    '&.Mui-error .MuiPickersOutlinedInput-notchedOutline': {
                        borderColor: colors.error,
                    },
                },
            },
        },
        MuiPickersFilledInput: {
            styleOverrides: {
                root: {
                    borderTopLeftRadius: MD3_SHAPE.small,
                    borderTopRightRadius: MD3_SHAPE.small,
                    backgroundColor: colors.surfaceContainerHighest,
                    '&:hover': {
                        backgroundColor: alpha(
                            colors.surfaceContainerHighest,
                            0.85,
                        ),
                    },
                    '&.Mui-focused': {
                        backgroundColor: colors.surfaceContainerHighest,
                    },
                },
            },
        },
        MuiPickerPopper: {
            styleOverrides: {
                paper: {
                    borderRadius: MD3_SHAPE.large,
                    backgroundColor: colors.surfaceContainerHigh,
                    backgroundImage: 'none',
                    border: `1px solid ${colors.outlineVariant}`,
                },
            },
        },
        MuiPickerDay: {
            styleOverrides: {
                root: {
                    borderRadius: MD3_SHAPE.full,
                    '&.Mui-selected': {
                        backgroundColor: colors.primary,
                        color: colors.onPrimary,
                        '&:hover, &:focus': {
                            backgroundColor: colors.primary,
                        },
                    },
                    '&.MuiPickerDay-today:not(.Mui-selected)': {
                        borderColor: colors.primary,
                        color: colors.primary,
                    },
                },
            },
        },
        MuiYearCalendar: {
            styleOverrides: {
                button: {
                    borderRadius: MD3_SHAPE.full,
                    '&.Mui-selected': {
                        backgroundColor: colors.primary,
                        color: colors.onPrimary,
                    },
                },
            },
        },
        MuiMonthCalendar: {
            styleOverrides: {
                button: {
                    borderRadius: MD3_SHAPE.full,
                    '&.Mui-selected': {
                        backgroundColor: colors.primary,
                        color: colors.onPrimary,
                    },
                },
            },
        },
        MuiClock: {
            styleOverrides: {
                clock: {
                    backgroundColor: colors.surfaceContainerHighest,
                },
                pin: {
                    backgroundColor: colors.primary,
                },
                amButton: {
                    border: `1px solid ${colors.outline}`,
                    color: colors.onSurfaceVariant,
                    '&.Mui-selected': {
                        backgroundColor: colors.tertiaryContainer,
                        color: colors.onTertiaryContainer,
                        borderColor: colors.outline,
                    },
                },
                pmButton: {
                    border: `1px solid ${colors.outline}`,
                    color: colors.onSurfaceVariant,
                    '&.Mui-selected': {
                        backgroundColor: colors.tertiaryContainer,
                        color: colors.onTertiaryContainer,
                        borderColor: colors.outline,
                    },
                },
            },
        },
        MuiClockPointer: {
            styleOverrides: {
                root: {
                    backgroundColor: colors.primary,
                },
                thumb: {
                    backgroundColor: colors.primary,
                    borderColor: colors.primary,
                },
            },
        },
        MuiClockNumber: {
            styleOverrides: {
                root: {
                    color: colors.onSurface,
                    '&.Mui-selected': {
                        color: colors.onPrimary,
                    },
                },
            },
        },
        MuiDigitalClock: {
            styleOverrides: {
                item: {
                    borderRadius: MD3_SHAPE.small,
                    marginInline: 4,
                    '&.Mui-selected': {
                        backgroundColor: colors.primaryContainer,
                        color: colors.onPrimaryContainer,
                        '&:hover, &:focus-visible': {
                            backgroundColor: colors.primaryContainer,
                        },
                    },
                },
            },
        },
        MuiPickersLayout: {
            styleOverrides: {
                actionBar: {
                    padding: '8px 12px',
                    '& .MuiButton-root': {
                        minWidth: 0,
                        paddingInline: 12,
                    },
                },
            },
        },
        MuiMultiSectionDigitalClock: {
            styleOverrides: {
                root: {
                    borderBottomColor: colors.outlineVariant,
                },
            },
        },
        MuiMultiSectionDigitalClockSection: {
            styleOverrides: {
                root: {
                    flex: '1 1 0',
                    width: 'auto',
                    minWidth: 64,
                    borderLeftColor: colors.outlineVariant,
                },
                item: {
                    width: 'calc(100% - 8px)',
                    minWidth: 48,
                    borderRadius: MD3_SHAPE.small,
                    '&.Mui-selected': {
                        backgroundColor: colors.primaryContainer,
                        color: colors.onPrimaryContainer,
                        '&:hover, &:focus-visible': {
                            backgroundColor: colors.primaryContainer,
                        },
                    },
                },
            },
        },
        MuiTimePickerToolbar: {
            styleOverrides: {
                root: {
                    backgroundColor: colors.surfaceContainerHigh,
                },
            },
        },
    } as unknown as Components<Omit<Theme, 'components'>>;

    const baseTheme = createTheme({
        md3,
        palette: {
            mode,
            primary: {
                main: colors.primary,
                light: colors.primaryContainer,
                dark: darken(colors.primary, isDark ? 0.12 : 0.15),
                contrastText: colors.onPrimary,
            },
            secondary: {
                main: colors.secondary,
                light: colors.secondaryContainer,
                dark: darken(colors.secondary, isDark ? 0.12 : 0.15),
                contrastText: colors.onSecondary,
            },
            error: statusPalette(severities.error),
            warning: statusPalette(severities.warning),
            success: statusPalette(severities.success),
            info: statusPalette(severities.info),
            background: {
                default: colors.surface,
                paper: colors.surfaceContainerLow,
            },
            text: {
                primary: colors.onSurface,
                secondary: colors.onSurfaceVariant,
                disabled: alpha(colors.onSurface, 0.38),
            },
            divider: colors.outlineVariant,
            action: {
                hover: alpha(colors.onSurface, 0.08),
                selected: alpha(colors.primary, 0.12),
                focus: alpha(colors.primary, 0.12),
                disabled: alpha(colors.onSurface, 0.38),
                disabledBackground: alpha(colors.onSurface, 0.12),
            },
        },
        shape: {
            borderRadius: MD3_SHAPE.medium,
        },
        shadows: buildMd3Shadows(colors.shadow, isDark),
        typography: {
            fontFamily:
                '"Inter", "Roboto", system-ui, -apple-system, "Segoe UI", sans-serif',
            h1: {
                fontWeight: 600,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
            },
            h2: {
                fontWeight: 600,
                letterSpacing: '-0.02em',
                lineHeight: 1.2,
            },
            h3: {
                fontWeight: 600,
                letterSpacing: '-0.015em',
                lineHeight: 1.25,
            },
            h4: {
                fontWeight: 600,
                letterSpacing: '-0.01em',
                lineHeight: 1.3,
            },
            h5: {
                fontWeight: 600,
                letterSpacing: '-0.005em',
                lineHeight: 1.35,
            },
            h6: {
                fontWeight: 600,
                lineHeight: 1.4,
            },
            subtitle1: {
                fontWeight: 500,
                lineHeight: 1.5,
            },
            subtitle2: {
                fontWeight: 500,
                lineHeight: 1.45,
            },
            button: {
                fontWeight: 500,
                letterSpacing: '0.01em',
                textTransform: 'none',
            },
        },
        components: {
            MuiCssBaseline: {
                styleOverrides: {
                    html: {
                        colorScheme: mode,
                        // Inherited by every scroll container. A transparent track lets the native scrollbar
                        // sit on the surface it scrolls (dialog, card, panel) instead of the browser's own
                        // light grey track, which looks like a white stripe on tonal surfaces.
                        scrollbarColor: `${colors.outline} transparent`,
                    },
                    body: {
                        backgroundColor: colors.surface,
                        color: colors.onSurface,
                        WebkitFontSmoothing: 'antialiased',
                        MozOsxFontSmoothing: 'grayscale',
                    },
                    '::selection': {
                        backgroundColor: colors.primary,
                        color: colors.onPrimary,
                    },
                    '@media (prefers-reduced-motion: reduce)': {
                        '*, *::before, *::after': {
                            animationDuration: '0.01ms !important',
                            animationIterationCount: '1 !important',
                            transitionDuration: '0.01ms !important',
                        },
                    },
                },
            },
            MuiAppBar: {
                defaultProps: {
                    elevation: 0,
                },
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                        ...(appBarVariant === 'brand' && !isDark
                            ? {
                                  backgroundColor: colors.brandPrimary,
                                  color: '#ffffff',
                                  borderBottom: `1px solid ${alpha('#000000', 0.08)}`,
                              }
                            : {
                                  backgroundColor: colors.surfaceContainer,
                                  color: colors.onSurface,
                                  borderBottom: `1px solid ${colors.outlineVariant}`,
                              }),
                    },
                },
            },
            MuiBackdrop: {
                styleOverrides: {
                    root: {
                        backgroundColor: alpha(colors.scrim, 0.32),
                    },
                    invisible: {
                        backgroundColor: 'transparent',
                    },
                },
            },
            MuiPaper: {
                variants: [
                    {
                        props: { variant: 'filled' },
                        style: {
                            backgroundColor: colors.surfaceContainerHighest,
                            border: 'none',
                            boxShadow: 'none',
                        },
                    },
                ],
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                    },
                    elevation0: {
                        backgroundColor: colors.surfaceContainerLowest,
                    },
                    elevation1: {
                        backgroundColor: colors.surfaceContainerLow,
                    },
                    elevation2: {
                        backgroundColor: colors.surfaceContainer,
                    },
                    elevation3: {
                        backgroundColor: colors.surfaceContainerHigh,
                    },
                    outlined: {
                        backgroundColor: colors.surfaceContainerLowest,
                        borderColor: colors.outlineVariant,
                    },
                },
            },
            MuiCard: {
                defaultProps: {
                    elevation: 0,
                },
                variants: [
                    {
                        props: { variant: 'filled' },
                        style: {
                            backgroundColor: colors.surfaceContainerHighest,
                            border: 'none',
                            boxShadow: 'none',
                        },
                    },
                    {
                        props: { raised: true },
                        style: {
                            backgroundColor: colors.surfaceContainerLow,
                            border: 'none',
                            boxShadow: `0 1px 2px 0 ${alpha(colors.shadow, isDark ? 0.42 : 0.14)}, 0 1px 3px 1px ${alpha(colors.shadow, isDark ? 0.28 : 0.08)}`,
                        },
                    },
                ],
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.large,
                        backgroundColor: colors.surfaceContainerLow,
                        border: `1px solid ${colors.outlineVariant}`,
                        backgroundImage: 'none',
                        transition: `background-color ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.standard}, border-color ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.standard}, box-shadow ${MD3_MOTION.duration.medium}ms ${MD3_MOTION.easing.emphasized}`,
                    },
                },
            },
            MuiCardHeader: {
                styleOverrides: {
                    title: {
                        fontWeight: 600,
                    },
                },
            },
            MuiButton: {
                defaultProps: {
                    disableElevation: true,
                },
                variants: [
                    {
                        props: { size: 'xs' },
                        style: {
                            minHeight: 32,
                            paddingInline: 12,
                            paddingBlock: 4,
                            fontSize: '0.8125rem',
                            lineHeight: 1.25,
                            '&:active:not(.Mui-disabled)': {
                                borderRadius: MD3_SHAPE.small,
                            },
                        },
                    },
                    {
                        props: { size: 'xl' },
                        style: {
                            minHeight: 96,
                            paddingInline: 48,
                            paddingBlock: 24,
                            fontSize: '1.5rem',
                            fontWeight: 500,
                            lineHeight: 1.33,
                            borderRadius: 48,
                            '&:active:not(.Mui-disabled)': {
                                borderRadius: MD3_SHAPE.large,
                            },
                        },
                    },
                    {
                        props: { variant: 'elevated' },
                        style: {
                            backgroundColor: colors.surfaceContainerLow,
                            color: colors.primary,
                            boxShadow: `0 1px 2px 0 ${alpha(colors.shadow, isDark ? 0.42 : 0.14)}, 0 1px 3px 1px ${alpha(colors.shadow, isDark ? 0.28 : 0.08)}`,
                            '&:hover': {
                                backgroundColor: colors.surfaceContainerLow,
                                backgroundImage: `linear-gradient(${alpha(colors.primary, 0.08)}, ${alpha(colors.primary, 0.08)})`,
                                boxShadow: `0 1px 2px 0 ${alpha(colors.shadow, isDark ? 0.46 : 0.16)}, 0 2px 6px 2px ${alpha(colors.shadow, isDark ? 0.34 : 0.1)}`,
                            },
                            '&.Mui-disabled': {
                                backgroundColor: alpha(colors.onSurface, 0.12),
                                color: alpha(colors.onSurface, 0.38),
                                boxShadow: 'none',
                            },
                            '&.MuiButton-loading.MuiButton-loadingPositionCenter':
                                {
                                    color: 'transparent',
                                },
                        },
                    },
                    {
                        props: { variant: 'tonal' },
                        style: {
                            backgroundColor: colors.secondaryContainer,
                            color: colors.onSecondaryContainer,
                            '&:hover': {
                                backgroundColor: colors.secondaryContainer,
                                backgroundImage: `linear-gradient(${alpha(colors.onSecondaryContainer, 0.08)}, ${alpha(colors.onSecondaryContainer, 0.08)})`,
                                boxShadow: `0 1px 2px 0 ${alpha(colors.shadow, isDark ? 0.32 : 0.14)}`,
                            },
                            '&.Mui-disabled': {
                                backgroundColor: alpha(colors.onSurface, 0.12),
                                color: alpha(colors.onSurface, 0.38),
                            },
                            '&.MuiButton-loading.MuiButton-loadingPositionCenter':
                                {
                                    color: 'transparent',
                                },
                        },
                    },
                    {
                        props: { variant: 'tonal', color: 'primary' },
                        style: {
                            backgroundColor: colors.primaryContainer,
                            color: colors.onPrimaryContainer,
                            '&:hover': {
                                backgroundColor: colors.primaryContainer,
                                backgroundImage: `linear-gradient(${alpha(colors.onPrimaryContainer, 0.08)}, ${alpha(colors.onPrimaryContainer, 0.08)})`,
                                boxShadow: `0 1px 2px 0 ${alpha(colors.shadow, isDark ? 0.32 : 0.14)}`,
                            },
                        },
                    },
                    {
                        props: { variant: 'tonal', color: 'error' },
                        style: {
                            backgroundColor: colors.errorContainer,
                            color: colors.onErrorContainer,
                            '&:hover': {
                                backgroundColor: colors.errorContainer,
                                backgroundImage: `linear-gradient(${alpha(colors.onErrorContainer, 0.08)}, ${alpha(colors.onErrorContainer, 0.08)})`,
                                boxShadow: `0 1px 2px 0 ${alpha(colors.shadow, isDark ? 0.32 : 0.14)}`,
                            },
                        },
                    },
                ],
                styleOverrides: {
                    root: {
                        borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                        textTransform: 'none',
                        fontWeight: 500,
                        paddingInline: 20,
                        transition: `background-color ${MD3_MOTION.effects.fast.css}, box-shadow ${MD3_MOTION.effects.fast.css}, border-color ${MD3_MOTION.effects.fast.css}, border-radius ${MD3_MOTION.spatial.fast.css}`,
                        '&:active:not(.Mui-disabled)': {
                            borderRadius: MD3_SHAPE.small,
                        },
                    },
                    sizeSmall: {
                        minHeight: 36,
                        paddingInline: 16,
                        paddingBlock: 6,
                        fontSize: '0.875rem',
                        lineHeight: 1.25,
                        '&:active:not(.Mui-disabled)': {
                            borderRadius: MD3_SHAPE.small,
                        },
                    },
                    sizeMedium: {
                        minHeight: 40,
                        paddingInline: 20,
                        paddingBlock: 8,
                        fontSize: '0.875rem',
                        lineHeight: 1.25,
                        '&:active:not(.Mui-disabled)': {
                            borderRadius: MD3_SHAPE.small,
                        },
                    },
                    sizeLarge: {
                        minHeight: 56,
                        paddingInline: 24,
                        paddingBlock: 16,
                        fontSize: '1rem',
                        lineHeight: 1.25,
                        borderRadius: 28,
                        '&:active:not(.Mui-disabled)': {
                            borderRadius: MD3_SHAPE.medium,
                        },
                    },
                    // MUI disables a loading button: keep the colors of the variant instead of the disabled look
                    // and show the progress only after MD3_LOADING_DELAY_MS, so a short request does not flicker
                    loading: ({ ownerState, theme }) => {
                        const keep = loadingColors(
                            theme,
                            ownerState.variant,
                            ownerState.color,
                        );
                        const center =
                            (ownerState.loadingPosition ?? 'center') ===
                            'center';
                        const delayed = `${MD3_MOTION.effects.fast.css} ${MD3_LOADING_DELAY_MS}ms`;
                        // The spinner inherits its color from the button here, so only the label may turn transparent
                        const hideLabelOnly =
                            center && keep.color === 'inherit';
                        return {
                            '&.Mui-disabled.MuiButton-loading': {
                                ...keep,
                                color:
                                    center && !hideLabelOnly
                                        ? 'transparent'
                                        : keep.color,
                                transition: `background-color ${MD3_MOTION.effects.fast.css}, color ${delayed}, -webkit-text-fill-color ${delayed}, box-shadow ${MD3_MOTION.effects.fast.css}, border-color ${MD3_MOTION.effects.fast.css}`,
                                ...(hideLabelOnly
                                    ? {
                                          WebkitTextFillColor: 'transparent',
                                          '& .MuiButton-startIcon, & .MuiButton-endIcon':
                                              {
                                                  opacity: 0,
                                                  transition: `opacity ${delayed}`,
                                              },
                                      }
                                    : {}),
                            },
                            '& .MuiButton-loadingIndicator': {
                                color: keep.color,
                                animation: `${loadingFadeIn} ${delayed} both`,
                            },
                        };
                    },
                    contained: ({ ownerState }) => ({
                        '&:hover': {
                            boxShadow: `0 1px 3px 1px ${alpha(colors.shadow, isDark ? 0.35 : 0.16)}`,
                            ...(ownerState.color === 'primary'
                                ? {
                                      backgroundColor: colors.primary,
                                      backgroundImage: `linear-gradient(${alpha(colors.onPrimary, 0.08)}, ${alpha(colors.onPrimary, 0.08)})`,
                                  }
                                : ownerState.color === 'secondary'
                                  ? {
                                        backgroundColor: colors.secondary,
                                        backgroundImage: `linear-gradient(${alpha(colors.onSecondary, 0.08)}, ${alpha(colors.onSecondary, 0.08)})`,
                                    }
                                  : ownerState.color === 'error'
                                    ? {
                                          backgroundColor: colors.error,
                                          backgroundImage: `linear-gradient(${alpha(colors.onError, 0.08)}, ${alpha(colors.onError, 0.08)})`,
                                      }
                                    : {}),
                        },
                    }),
                    outlined: ({ ownerState }) => ({
                        borderColor:
                            ownerState.color === 'error'
                                ? alpha(colors.error, 0.6)
                                : colors.outline,
                        ...(ownerState.color === 'primary'
                            ? {
                                  '&:hover': {
                                      borderColor: colors.primary,
                                      backgroundColor: alpha(
                                          colors.primary,
                                          0.08,
                                      ),
                                  },
                              }
                            : ownerState.color === 'error'
                              ? {
                                    '&:hover': {
                                        borderColor: colors.error,
                                        backgroundColor: alpha(
                                            colors.error,
                                            0.08,
                                        ),
                                    },
                                }
                              : {}),
                    }),
                    text: ({ ownerState }) => ({
                        paddingInline:
                            ownerState.size === 'xl'
                                ? 24
                                : ownerState.size === 'large'
                                  ? 16
                                  : ownerState.size === 'small' ||
                                      ownerState.size === 'xs'
                                    ? 10
                                    : 12,
                        ...(ownerState.color === 'primary'
                            ? {
                                  '&:hover': {
                                      backgroundColor: alpha(
                                          colors.primary,
                                          0.08,
                                      ),
                                  },
                              }
                            : ownerState.color === 'error'
                              ? {
                                    '&:hover': {
                                        backgroundColor: alpha(
                                            colors.error,
                                            0.08,
                                        ),
                                    },
                                }
                              : {}),
                    }),
                },
            },
            MuiIconButton: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                        transition: `background-color ${MD3_MOTION.effects.fast.css}, color ${MD3_MOTION.effects.fast.css}, border-radius ${MD3_MOTION.spatial.fast.css}`,
                        '&:active:not(.Mui-disabled)': {
                            borderRadius: MD3_SHAPE.small,
                        },
                    },
                },
            },
            MuiFab: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.large,
                        textTransform: 'none',
                        fontWeight: 500,
                        backgroundColor: colors.surfaceContainerHigh,
                        color: colors.primary,
                        boxShadow: `0 2px 6px 2px ${alpha(colors.shadow, isDark ? 0.38 : 0.16)}`,
                        transition: `background-color ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.standard}, box-shadow ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.standard}, transform ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.expressiveFastSpatial}`,
                        '&:hover': {
                            backgroundColor: colors.surfaceContainerHigh,
                            backgroundImage: `linear-gradient(${alpha(colors.primary, 0.08)}, ${alpha(colors.primary, 0.08)})`,
                            boxShadow: `0 4px 10px 3px ${alpha(colors.shadow, isDark ? 0.44 : 0.2)}`,
                        },
                        '&:active': {
                            transform: 'scale(0.97)',
                        },
                    },
                    primary: {
                        backgroundColor: colors.primaryContainer,
                        color: colors.onPrimaryContainer,
                        '&:hover': {
                            backgroundColor: colors.primaryContainer,
                            backgroundImage: `linear-gradient(${alpha(colors.onPrimaryContainer, 0.08)}, ${alpha(colors.onPrimaryContainer, 0.08)})`,
                        },
                    },
                    secondary: {
                        backgroundColor: colors.secondaryContainer,
                        color: colors.onSecondaryContainer,
                        '&:hover': {
                            backgroundColor: colors.secondaryContainer,
                            backgroundImage: `linear-gradient(${alpha(colors.onSecondaryContainer, 0.08)}, ${alpha(colors.onSecondaryContainer, 0.08)})`,
                        },
                    },
                    extended: {
                        borderRadius: MD3_SHAPE.large,
                        paddingInline: 20,
                    },
                },
            },
            MuiDialog: {
                styleOverrides: {
                    // While the on-screen keyboard is open, useKeyboardViewport publishes the visible area:
                    // the dialog layer shrinks to it, so the dialog stays centered in what is visible.
                    root: {
                        'html[data-tss-keyboard="open"] &': {
                            top: 'var(--tss-vv-top, 0px)',
                            bottom: 'auto',
                            height: 'var(--tss-vv-height, 100%)',
                        },
                    },
                    paper: {
                        borderRadius: MD3_SHAPE.extraLarge,
                        backgroundColor: colors.surfaceContainerHigh,
                        backgroundImage: 'none',
                        border: `1px solid ${colors.outlineVariant}`,
                        '&.MuiDialog-paperFullScreen': {
                            borderRadius: 0,
                            border: 'none',
                        },
                        // On phones never taller than the visible area, the content scrolls
                        '@media (max-width:599.95px)': {
                            '&:not(.MuiDialog-paperFullScreen)': {
                                margin: 16,
                                maxHeight:
                                    'calc(var(--tss-vv-height, 100dvh) - 32px)',
                            },
                        },
                    },
                },
            },
            MuiDialogTitle: {
                styleOverrides: {
                    root: {
                        fontWeight: 600,
                        padding: '24px 24px 12px',
                    },
                },
            },
            MuiDialogContent: {
                styleOverrides: {
                    root: {
                        paddingInline: 24,
                    },
                },
            },
            MuiDialogContentText: {
                styleOverrides: {
                    root: {
                        color: colors.onSurfaceVariant,
                    },
                },
            },
            MuiDialogActions: {
                styleOverrides: {
                    root: {
                        padding: '16px 24px 20px',
                        gap: 8,
                    },
                },
            },
            MuiMenu: {
                styleOverrides: {
                    paper: {
                        borderRadius: MD3_SHAPE.medium,
                        backgroundColor: colors.surfaceContainer,
                        border: `1px solid ${colors.outlineVariant}`,
                        marginTop: 6,
                    },
                    list: {
                        padding: 6,
                    },
                },
            },
            MuiMenuItem: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.small,
                        marginBlock: 1,
                        '&.Mui-selected': {
                            backgroundColor: colors.secondaryContainer,
                            color: colors.onSecondaryContainer,
                            '&:hover': {
                                backgroundColor: alpha(
                                    colors.secondaryContainer,
                                    0.88,
                                ),
                            },
                        },
                    },
                },
            },
            MuiPopover: {
                styleOverrides: {
                    paper: {
                        borderRadius: MD3_SHAPE.medium,
                        backgroundColor: colors.surfaceContainer,
                        border: `1px solid ${colors.outlineVariant}`,
                    },
                },
            },
            MuiDrawer: {
                styleOverrides: {
                    paper: ({ ownerState }) => ({
                        backgroundColor: colors.surfaceContainerLow,
                        borderColor: colors.outlineVariant,
                        ...(ownerState.anchor === 'left'
                            ? {
                                  borderTopRightRadius: MD3_SHAPE.large,
                                  borderBottomRightRadius: MD3_SHAPE.large,
                              }
                            : ownerState.anchor === 'right'
                              ? {
                                    borderTopLeftRadius: MD3_SHAPE.large,
                                    borderBottomLeftRadius: MD3_SHAPE.large,
                                }
                              : ownerState.anchor === 'bottom'
                                ? {
                                      borderTopLeftRadius: MD3_SHAPE.extraLarge,
                                      borderTopRightRadius:
                                          MD3_SHAPE.extraLarge,
                                      // Sits on top of the on-screen keyboard (see useKeyboardViewport)
                                      'html[data-tss-keyboard="open"] &': {
                                          bottom: 'calc(100% - var(--tss-vv-top, 0px) - var(--tss-vv-height, 100%))',
                                          maxHeight:
                                              'var(--tss-vv-height, 100%)',
                                      },
                                  }
                                : {}),
                    }),
                },
            },
            MuiListItemButton: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.full,
                        transition: `background-color ${MD3_MOTION.effects.fast.css}, color ${MD3_MOTION.effects.fast.css}`,
                        '&.Mui-selected': {
                            backgroundColor: colors.secondaryContainer,
                            color: colors.onSecondaryContainer,
                            '& .MuiListItemIcon-root': {
                                color: colors.onSecondaryContainer,
                            },
                            '&:hover': {
                                backgroundColor: colors.secondaryContainer,
                                backgroundImage: `linear-gradient(${alpha(colors.onSecondaryContainer, 0.08)}, ${alpha(colors.onSecondaryContainer, 0.08)})`,
                            },
                        },
                    },
                },
            },
            MuiAutocomplete: {
                styleOverrides: {
                    paper: {
                        borderRadius: MD3_SHAPE.medium,
                        backgroundColor: colors.surfaceContainer,
                        backgroundImage: 'none',
                        border: `1px solid ${colors.outlineVariant}`,
                        marginTop: 4,
                    },
                    listbox: {
                        padding: 6,
                        '& .MuiAutocomplete-option': {
                            borderRadius: MD3_SHAPE.small,
                            marginBlock: 1,
                            '&[aria-selected="true"]': {
                                backgroundColor: colors.secondaryContainer,
                                color: colors.onSecondaryContainer,
                                '&.Mui-focused': {
                                    backgroundColor: colors.secondaryContainer,
                                    backgroundImage: `linear-gradient(${alpha(colors.onSecondaryContainer, 0.08)}, ${alpha(colors.onSecondaryContainer, 0.08)})`,
                                },
                            },
                        },
                    },
                },
            },
            MuiBottomNavigation: {
                styleOverrides: {
                    root: {
                        height: 80,
                        backgroundColor: colors.surfaceContainer,
                        borderTop: `1px solid ${colors.outlineVariant}`,
                    },
                },
            },
            MuiBottomNavigationAction: {
                styleOverrides: {
                    root: {
                        position: 'relative',
                        color: colors.onSurfaceVariant,
                        padding: '12px 0 16px',
                        gap: 4,
                        transition: `color ${MD3_MOTION.effects.fast.css}`,
                        '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 12,
                            left: '50%',
                            width: 64,
                            height: 32,
                            borderRadius: MD3_SHAPE.full,
                            backgroundColor: colors.secondaryContainer,
                            transform: 'translateX(-50%) scaleX(0.45)',
                            opacity: 0,
                            transition: `transform ${MD3_MOTION.spatial.fast.css}, opacity ${MD3_MOTION.effects.fast.css}`,
                            pointerEvents: 'none',
                        },
                        '& .MuiSvgIcon-root': {
                            position: 'relative',
                            zIndex: 1,
                        },
                        '& .MuiBottomNavigationAction-label': {
                            position: 'relative',
                            zIndex: 1,
                            marginTop: 4,
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            lineHeight: 1.33,
                            '&.Mui-selected': {
                                fontSize: '0.75rem',
                            },
                        },
                        '&.Mui-selected': {
                            color: colors.secondary,
                            '& .MuiSvgIcon-root': {
                                color: colors.onSecondaryContainer,
                            },
                            '&::before': {
                                transform: 'translateX(-50%) scaleX(1)',
                                opacity: 1,
                            },
                        },
                    },
                },
            },
            MuiSlider: {
                styleOverrides: {
                    root: {
                        // Inset interactive 0%..100% range by 8dp (half of the 16dp pill height) so the
                        // 0%/100% thumb and stop dots share the exact centers of the rounded pill endcaps
                        width: 'calc(100% - 16px)',
                        marginInline: 8,
                        height: 16,
                        padding: '14px 0',
                        '&.MuiSlider-vertical': {
                            width: 16,
                            height: 'calc(100% - 16px)',
                            marginInline: 0,
                            marginBlock: 8,
                            padding: '0 14px',
                            '& .MuiSlider-rail': {
                                width: 16,
                                left: '50%',
                                bottom: -8,
                                height: 'calc(100% + 16px)',
                            },
                            '& .MuiSlider-track': {
                                width: 16,
                                borderRadius: `${MD3_SHAPE.large}px`,
                                '&[style*="bottom: 0%"]': {
                                    boxSizing: 'content-box',
                                    marginBottom: -8,
                                    paddingBottom: 8,
                                },
                                '&[style*="height: 0%"]': {
                                    opacity: 0,
                                },
                            },
                            '& .MuiSlider-thumb': {
                                width: 44,
                                height: 4,
                                '&.Mui-active': {
                                    height: 2,
                                    outlineWidth: 7,
                                },
                            },
                            '& .MuiSlider-mark': {
                                left: '50%',
                                transform: 'translate(-50%, 50%)',
                            },
                        },
                    },
                    rail: ({ ownerState }) => ({
                        left: -8,
                        width: 'calc(100% + 16px)',
                        height: 16,
                        opacity: 1,
                        borderRadius: MD3_SHAPE.large,
                        backgroundColor: colors.secondaryContainer,
                        // Continuous MD3 sliders show a single trailing 4dp stop dot at the 100% endcap center
                        ...(!ownerState.marks &&
                        ownerState.orientation !== 'vertical'
                            ? {
                                  '&::after': {
                                      content: '""',
                                      position: 'absolute',
                                      top: 0,
                                      bottom: 0,
                                      insetInlineEnd: 0,
                                      height: '100%',
                                      aspectRatio: '1 / 1',
                                      backgroundImage: `radial-gradient(circle, ${colors.onSecondaryContainer} 0 1.85px, transparent 2.15px)`,
                                      pointerEvents: 'none',
                                  },
                              }
                            : {}),
                    }),
                    track: {
                        height: 16,
                        border: 'none',
                        borderTopLeftRadius: MD3_SHAPE.large,
                        borderBottomLeftRadius: MD3_SHAPE.large,
                        borderTopRightRadius: 2,
                        borderBottomRightRadius: 2,
                        '&[style*="left: 0%"]': {
                            boxSizing: 'content-box',
                            marginLeft: -8,
                            paddingLeft: 8,
                        },
                        '&[style*="right: 0%"]': {
                            boxSizing: 'content-box',
                            marginRight: -8,
                            paddingRight: 8,
                        },
                        '&[style*="width: 0%"]': {
                            opacity: 0,
                        },
                    },
                    thumb: {
                        zIndex: 2,
                        width: 4,
                        height: 44,
                        borderRadius: MD3_SHAPE.full,
                        backgroundColor: colors.primary,
                        boxShadow: 'none',
                        // 2dp half-thumb + 6dp MD3 ThumbTrackGapSize = 8dp, matching the pill endcap radius
                        outline: `6px solid var(--md3-slider-surface, ${colors.surface})`,
                        transition: `width ${MD3_MOTION.spatial.fast.css}, height ${MD3_MOTION.spatial.fast.css}, outline-width ${MD3_MOTION.spatial.fast.css}, box-shadow ${MD3_MOTION.effects.fast.css}`,
                        '&::before': {
                            boxShadow: 'none',
                        },
                        '&:hover, &.Mui-focusVisible': {
                            boxShadow: `0 0 0 6px ${alpha(colors.primary, 0.12)}`,
                        },
                        '&.Mui-active': {
                            width: 2,
                            outlineWidth: 7,
                            boxShadow: `0 0 0 8px ${alpha(colors.primary, 0.16)}`,
                        },
                        '&.Mui-disabled': {
                            backgroundColor: alpha(colors.onSurface, 0.38),
                        },
                    },
                    mark: {
                        zIndex: 1,
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        backgroundColor: colors.onSecondaryContainer,
                        transform: 'translate(-50%, -50%)',
                    },
                    markActive: {
                        backgroundColor: colors.onPrimary,
                        opacity: 1,
                    },
                    valueLabel: {
                        backgroundColor: colors.inverseSurface,
                        color: colors.inverseOnSurface,
                        borderRadius: MD3_SHAPE.full,
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        padding: '4px 12px',
                        '&::before': {
                            display: 'none',
                        },
                    },
                },
            },
            MuiOutlinedInput: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.medium,
                        backgroundColor: colors.surfaceContainerLowest,
                        '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: colors.outline,
                            transition: `border-color ${MD3_MOTION.duration.short}ms ${MD3_MOTION.easing.standard}`,
                        },
                        '&:hover:not(.Mui-disabled, .Mui-error) .MuiOutlinedInput-notchedOutline':
                            {
                                borderColor: colors.onSurface,
                            },
                        '&.Mui-focused:not(.Mui-error) .MuiOutlinedInput-notchedOutline':
                            {
                                borderColor: colors.primary,
                                borderWidth: 2,
                            },
                        '&.Mui-error .MuiOutlinedInput-notchedOutline': {
                            borderColor: colors.error,
                        },
                    },
                },
            },
            MuiFilledInput: {
                styleOverrides: {
                    root: {
                        borderTopLeftRadius: MD3_SHAPE.small,
                        borderTopRightRadius: MD3_SHAPE.small,
                        backgroundColor: colors.surfaceContainerHighest,
                        '&:hover': {
                            backgroundColor: alpha(
                                colors.surfaceContainerHighest,
                                0.85,
                            ),
                        },
                    },
                },
            },
            ...pickerComponents,
            MuiChip: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.small,
                        fontWeight: 500,
                        lineHeight: 1.25,
                        // MUI gives chip avatars a grey text color for its own grey avatars; on the primary
                        // background of ours it is hard to read. Primary and secondary chips set both colors.
                        '&:not(.MuiChip-colorPrimary, .MuiChip-colorSecondary) .MuiChip-avatar.MuiAvatar-colorDefault':
                            {
                                color: colors.onPrimary,
                            },
                    },
                    label: {
                        lineHeight: 1.25,
                        paddingBlock: 4,
                        // Trim asymmetric OS font ascent/descent (e.g. Windows Segoe UI)
                        // so chip labels sit optically centered; 4px block padding keeps
                        // room for descenders (g, y, p) under overflow: hidden.
                        textBoxTrim: 'trim-both',
                        textBoxEdge: 'cap alphabetic',
                    } as Record<string, unknown>,
                    // Only neutral chips get the MD3 outline color; a colored chip (error, warning, …) keeps the
                    // border in its own color, otherwise e.g. an error chip shows red text in a grey frame
                    outlined: ({ ownerState }) =>
                        !ownerState.color || ownerState.color === 'default'
                            ? { borderColor: colors.outline }
                            : {},
                    sizeSmall: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            fontSize: '0.75rem',
                            height: 22,
                        },
                    }),
                },
            },
            MuiAlert: {
                styleOverrides: {
                    // One rule for every severity, like MD3: standard = container roles,
                    // filled = color/onColor, outlined = color border on the surface.
                    root: ({ ownerState }) => {
                        const key = (ownerState.color ??
                            ownerState.severity ??
                            'success') as string;
                        const roles =
                            key in severities
                                ? severities[key as Md3Severity]
                                : undefined;
                        const base = {
                            borderRadius: MD3_SHAPE.medium,
                            alignItems: 'center',
                        };
                        if (!roles) {
                            return base;
                        }
                        if (ownerState.variant === 'filled') {
                            return {
                                ...base,
                                backgroundColor: roles.color,
                                color: roles.onColor,
                                '& .MuiAlert-icon': { color: roles.onColor },
                                '&::selection, & ::selection': {
                                    backgroundColor: roles.container,
                                    color: roles.onContainer,
                                },
                            };
                        }
                        if (ownerState.variant === 'outlined') {
                            return {
                                ...base,
                                backgroundColor: 'transparent',
                                borderColor: roles.color,
                                color: colors.onSurface,
                                '& .MuiAlert-icon': { color: roles.color },
                            };
                        }
                        return {
                            ...base,
                            backgroundColor: roles.container,
                            color: roles.onContainer,
                            '& .MuiAlert-icon': {
                                color: isDark ? roles.onContainer : roles.color,
                            },
                        };
                    },
                },
            },
            MuiTabs: {
                styleOverrides: {
                    indicator: {
                        height: 3,
                        borderTopLeftRadius: 3,
                        borderTopRightRadius: 3,
                        transition: `all ${MD3_MOTION.spatial.default.css}`,
                    },
                },
            },
            MuiTab: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                        fontWeight: 500,
                        minHeight: 48,
                        transition: `color ${MD3_MOTION.effects.fast.css}, background-color ${MD3_MOTION.effects.fast.css}`,
                    },
                },
            },
            MuiCheckbox: {
                styleOverrides: {
                    root: {
                        transition: `color ${MD3_MOTION.effects.fast.css}, background-color ${MD3_MOTION.effects.fast.css}`,
                        '& .MuiSvgIcon-root': {
                            transition: `transform ${MD3_MOTION.spatial.fast.css}`,
                        },
                        '&:active .MuiSvgIcon-root': {
                            transform: 'scale(0.86)',
                        },
                        '&.Mui-checked .MuiSvgIcon-root': {
                            transform: 'scale(1.04)',
                        },
                    },
                },
            },
            MuiRadio: {
                styleOverrides: {
                    root: {
                        transition: `color ${MD3_MOTION.effects.fast.css}, background-color ${MD3_MOTION.effects.fast.css}`,
                        '& .MuiSvgIcon-root': {
                            transition: `transform ${MD3_MOTION.spatial.fast.css}`,
                        },
                        '&:active .MuiSvgIcon-root': {
                            transform: 'scale(0.86)',
                        },
                    },
                },
            },
            MuiToggleButtonGroup: {
                styleOverrides: {
                    root: {
                        gap: 2,
                        borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                        '& .MuiToggleButtonGroup-grouped': {
                            margin: 0,
                            border: 0,
                            borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                            '&.Mui-disabled': {
                                border: 0,
                            },
                        },
                        // Horizontal connected button group (M3 Expressive specs: 2dp gap, 8dp inner corners, full outer corners)
                        '&.MuiToggleButtonGroup-horizontal': {
                            '& .MuiToggleButtonGroup-firstButton': {
                                borderTopLeftRadius: MD3_PILL_ANIMATABLE_RADIUS,
                                borderBottomLeftRadius:
                                    MD3_PILL_ANIMATABLE_RADIUS,
                                borderTopRightRadius: MD3_SHAPE.small,
                                borderBottomRightRadius: MD3_SHAPE.small,
                            },
                            '& .MuiToggleButtonGroup-middleButton': {
                                marginLeft: 0,
                                borderLeft: 0,
                                borderRadius: MD3_SHAPE.small,
                            },
                            '& .MuiToggleButtonGroup-lastButton': {
                                marginLeft: 0,
                                borderLeft: 0,
                                borderTopLeftRadius: MD3_SHAPE.small,
                                borderBottomLeftRadius: MD3_SHAPE.small,
                                borderTopRightRadius:
                                    MD3_PILL_ANIMATABLE_RADIUS,
                                borderBottomRightRadius:
                                    MD3_PILL_ANIMATABLE_RADIUS,
                            },
                        },
                        // Vertical connected button group
                        '&.MuiToggleButtonGroup-vertical': {
                            '& .MuiToggleButtonGroup-firstButton': {
                                borderTopLeftRadius: MD3_PILL_ANIMATABLE_RADIUS,
                                borderTopRightRadius:
                                    MD3_PILL_ANIMATABLE_RADIUS,
                                borderBottomLeftRadius: MD3_SHAPE.small,
                                borderBottomRightRadius: MD3_SHAPE.small,
                            },
                            '& .MuiToggleButtonGroup-middleButton': {
                                marginTop: 0,
                                borderTop: 0,
                                borderRadius: MD3_SHAPE.small,
                            },
                            '& .MuiToggleButtonGroup-lastButton': {
                                marginTop: 0,
                                borderTop: 0,
                                borderTopLeftRadius: MD3_SHAPE.small,
                                borderTopRightRadius: MD3_SHAPE.small,
                                borderBottomLeftRadius:
                                    MD3_PILL_ANIMATABLE_RADIUS,
                                borderBottomRightRadius:
                                    MD3_PILL_ANIMATABLE_RADIUS,
                            },
                        },
                        // Selected segment morphs all 4 corners to pill; pressed segment morphs inward cleanly
                        '&.MuiToggleButtonGroup-horizontal, &.MuiToggleButtonGroup-vertical':
                            {
                                '& .MuiToggleButtonGroup-grouped.Mui-selected':
                                    {
                                        borderRadius:
                                            MD3_PILL_ANIMATABLE_RADIUS,
                                    },
                                '& .MuiToggleButtonGroup-grouped:not(.Mui-disabled):active':
                                    {
                                        borderRadius: MD3_SHAPE.extraSmall,
                                    },
                                '& .MuiToggleButtonGroup-grouped.Mui-selected:not(.Mui-disabled):active':
                                    {
                                        borderRadius: MD3_SHAPE.small,
                                    },
                            },
                    },
                },
            },
            MuiToggleButton: {
                styleOverrides: {
                    root: {
                        textTransform: 'none',
                        fontWeight: 500,
                        border: 0,
                        borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                        paddingInline: 18,
                        backgroundColor: colors.surfaceContainerHighest,
                        color: colors.onSurfaceVariant,
                        transition: `background-color ${MD3_MOTION.effects.default.css}, color ${MD3_MOTION.effects.default.css}, border-radius ${MD3_MOTION.spatial.fast.css}, padding ${MD3_MOTION.spatial.default.css}`,
                        '&:hover': {
                            backgroundColor: colors.surfaceContainerHighest,
                            backgroundImage: `linear-gradient(${alpha(colors.onSurface, 0.08)}, ${alpha(colors.onSurface, 0.08)})`,
                        },
                        '&:active:not(.Mui-disabled)': {
                            borderRadius: MD3_SHAPE.small,
                        },
                        '&.Mui-disabled': {
                            border: 0,
                            backgroundColor: alpha(colors.onSurface, 0.12),
                            color: alpha(colors.onSurface, 0.38),
                        },
                        '&.Mui-selected': {
                            backgroundColor: colors.primary,
                            color: colors.onPrimary,
                            borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                            '&:hover': {
                                backgroundColor: colors.primary,
                                backgroundImage: `linear-gradient(${alpha(colors.onPrimary, 0.08)}, ${alpha(colors.onPrimary, 0.08)})`,
                            },
                            '&:active:not(.Mui-disabled)': {
                                borderRadius: MD3_SHAPE.small,
                            },
                        },
                    },
                    sizeSmall: {
                        paddingInline: 14,
                    },
                },
            },
            MuiFormControlLabel: {
                styleOverrides: {
                    root: {
                        '&:has(.MuiSwitch-root)': {
                            marginLeft: -4,
                            gap: 2,
                        },
                    },
                },
            },
            MuiSwitch: {
                defaultProps: {
                    slots: {
                        switchBase: Md3SwitchBaseSlot,
                        thumb: Md3SwitchThumbSlot,
                    },
                },
                styleOverrides: {
                    root: {
                        width: 52,
                        height: 32,
                        padding: 0,
                        margin: '6px 10px 6px 4px',
                        overflow: 'visible',
                    },
                    sizeSmall: ({ ownerState }) => {
                        const hideIcons = Boolean(ownerState.hideIcons);
                        return {
                            width: 40,
                            height: 24,
                            padding: 0,
                            margin: '4px 8px 4px 4px',
                            '& .MuiSwitch-switchBase': {
                                padding: hideIcons ? 6 : 3,
                                '&:active:not(.Mui-disabled)': {
                                    padding: 1,
                                    '& .MuiSwitch-thumb': {
                                        width: 22,
                                        height: 22,
                                    },
                                },
                                '&.Mui-checked': {
                                    transform: 'translateX(16px)',
                                    padding: 3,
                                    '& .MuiSwitch-thumb': {
                                        width: 18,
                                        height: 18,
                                    },
                                    '&:active:not(.Mui-disabled)': {
                                        padding: 1,
                                        '& .MuiSwitch-thumb': {
                                            width: 22,
                                            height: 22,
                                        },
                                    },
                                },
                            },
                            '& .MuiSwitch-thumb': {
                                width: hideIcons ? 12 : 18,
                                height: hideIcons ? 12 : 18,
                                '& .Md3Switch-icon': {
                                    width: 12,
                                    height: 12,
                                },
                            },
                        };
                    },
                    switchBase: ({ ownerState }) => {
                        const hideIcons = Boolean(ownerState.hideIcons);
                        const selected = switchColorRoles(
                            colors,
                            ownerState.color,
                        );
                        return {
                            padding: hideIcons ? 8 : 4,
                            borderRadius: '50%',
                            color: colors.outline,
                            transition: `transform ${MD3_MOTION.spatial.fast.css}, padding ${MD3_MOTION.spatial.fast.css}`,
                            '&:hover:not(.Mui-disabled)': {
                                backgroundColor: alpha(colors.onSurface, 0.08),
                                '& .MuiSwitch-thumb': {
                                    backgroundColor: colors.onSurfaceVariant,
                                },
                            },
                            '&:active:not(.Mui-disabled)': {
                                padding: 2,
                                '& .MuiSwitch-thumb': {
                                    width: 28,
                                    height: 28,
                                    backgroundColor: colors.onSurfaceVariant,
                                },
                            },
                            '& .Md3Switch-iconOff': {
                                opacity: 1,
                                transform: 'scale(1)',
                            },
                            '& .Md3Switch-iconOn': {
                                opacity: 0,
                                transform: 'scale(0.5)',
                            },
                            '&.Mui-checked': {
                                transform: 'translateX(20px)',
                                padding: 4,
                                color: selected.handle,
                                '&:hover:not(.Mui-disabled)': {
                                    backgroundColor: alpha(
                                        selected.track,
                                        0.12,
                                    ),
                                    '& .MuiSwitch-thumb': {
                                        backgroundColor: selected.hoverHandle,
                                    },
                                },
                                '&:active:not(.Mui-disabled)': {
                                    padding: 2,
                                    '& .MuiSwitch-thumb': {
                                        width: 28,
                                        height: 28,
                                        backgroundColor: selected.hoverHandle,
                                    },
                                },
                                '& .MuiSwitch-thumb': {
                                    width: 24,
                                    height: 24,
                                    backgroundColor: selected.handle,
                                    color: selected.icon,
                                },
                                '& .Md3Switch-iconOff': {
                                    opacity: 0,
                                    transform: 'scale(0.5)',
                                },
                                '& .Md3Switch-iconOn': {
                                    opacity: 1,
                                    transform: 'scale(1)',
                                },
                                '& + .MuiSwitch-track': {
                                    backgroundColor: selected.track,
                                    borderColor: selected.track,
                                    opacity: 1,
                                },
                            },
                            '&.Mui-disabled': {
                                color: alpha(colors.onSurface, 0.38),
                                '& .MuiSwitch-thumb': {
                                    backgroundColor: alpha(
                                        colors.onSurface,
                                        0.38,
                                    ),
                                    color: colors.surfaceContainerHighest,
                                },
                                '& + .MuiSwitch-track': {
                                    backgroundColor: alpha(
                                        colors.surfaceContainerHighest,
                                        0.12,
                                    ),
                                    borderColor: alpha(colors.onSurface, 0.12),
                                    opacity: 1,
                                },
                                '&.Mui-checked': {
                                    '& .MuiSwitch-thumb': {
                                        backgroundColor: colors.surface,
                                        color: alpha(colors.onSurface, 0.38),
                                    },
                                    '& + .MuiSwitch-track': {
                                        backgroundColor: alpha(
                                            colors.onSurface,
                                            0.12,
                                        ),
                                        borderColor: 'transparent',
                                        opacity: 1,
                                    },
                                },
                            },
                        };
                    },
                    thumb: ({ ownerState }) => {
                        const hideIcons = Boolean(ownerState.hideIcons);
                        return {
                            position: 'relative',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: hideIcons ? 16 : 24,
                            height: hideIcons ? 16 : 24,
                            boxShadow: 'none',
                            backgroundColor: colors.outline,
                            color: colors.surfaceContainerHighest,
                            transition: `width ${MD3_MOTION.spatial.fast.css}, height ${MD3_MOTION.spatial.fast.css}, background-color ${MD3_MOTION.effects.fast.css}, color ${MD3_MOTION.effects.fast.css}`,
                            '& .Md3Switch-icon': {
                                position: 'absolute',
                                width: 16,
                                height: 16,
                                pointerEvents: 'none',
                                transition: `opacity ${MD3_MOTION.effects.fast.css}, transform ${MD3_MOTION.spatial.fast.css}`,
                            },
                        };
                    },
                    track: {
                        borderRadius: MD3_SHAPE.full,
                        backgroundColor: colors.surfaceContainerHighest,
                        border: `2px solid ${colors.outline}`,
                        opacity: 1,
                        transition: `background-color ${MD3_MOTION.effects.fast.css}, border-color ${MD3_MOTION.effects.fast.css}`,
                    },
                },
            },
            MuiTableContainer: {
                styleOverrides: {
                    root: {
                        borderRadius: MD3_SHAPE.large,
                        border: `1px solid ${colors.outlineVariant}`,
                        backgroundColor: colors.surfaceContainerLowest,
                    },
                },
            },
            MuiTableHead: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.surfaceContainer,
                    },
                },
            },
            MuiTableRow: {
                styleOverrides: {
                    root: {
                        '&.MuiTableRow-hover:hover': {
                            backgroundColor: alpha(colors.primary, 0.05),
                        },
                    },
                },
            },
            MuiTableCell: {
                styleOverrides: {
                    root: {
                        borderBottomColor: colors.outlineVariant,
                    },
                    head: {
                        fontWeight: 600,
                        color: colors.onSurfaceVariant,
                    },
                    sizeMedium: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            padding: t.spacing(1, 1),
                            fontSize: '0.8125rem',
                        },
                    }),
                    sizeSmall: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            padding: t.spacing(0.75, 0.75),
                            fontSize: '0.75rem',
                        },
                    }),
                },
            },
            MuiTablePagination: {
                styleOverrides: {
                    toolbar: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            paddingLeft: t.spacing(1),
                            paddingRight: t.spacing(1),
                            minHeight: 44,
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                        },
                    }),
                    displayedRows: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            fontSize: '0.75rem',
                            margin: t.spacing(0.5, 0),
                        },
                    }),
                    selectLabel: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            fontSize: '0.75rem',
                            margin: t.spacing(0.5, 0),
                        },
                    }),
                    actions: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            marginLeft: t.spacing(0.5),
                        },
                    }),
                },
            },
            MuiBreadcrumbs: {
                styleOverrides: {
                    root: ({ theme: t }) => ({
                        [t.breakpoints.down('sm')]: {
                            fontSize: '0.8125rem',
                        },
                    }),
                    ol: {
                        alignItems: 'center',
                    },
                    li: {
                        display: 'inline-flex',
                        alignItems: 'center',
                    },
                    separator: ({ theme: t }) => ({
                        display: 'inline-flex',
                        alignItems: 'center',
                        [t.breakpoints.down('sm')]: {
                            marginLeft: t.spacing(0.5),
                            marginRight: t.spacing(0.5),
                        },
                    }),
                },
            },
            MuiTooltip: {
                styleOverrides: {
                    tooltip: {
                        backgroundColor: colors.inverseSurface,
                        color: colors.inverseOnSurface,
                        borderRadius: MD3_SHAPE.small,
                        fontSize: '0.75rem',
                        padding: '6px 10px',
                    },
                    arrow: {
                        color: colors.inverseSurface,
                    },
                },
            },
            MuiCollapse: {
                defaultProps: {
                    timeout: MD3_MOTION.spatial.default.duration,
                },
                styleOverrides: {
                    root: {
                        transitionTimingFunction: `${MD3_MOTION.spatial.default.easing} !important`,
                    },
                },
            },
            MuiAccordion: {
                defaultProps: {
                    elevation: 0,
                },
                styleOverrides: {
                    root: {
                        backgroundColor: colors.surfaceContainerLow,
                        border: `1px solid ${colors.outlineVariant}`,
                        transition: `margin ${MD3_MOTION.spatial.default.css}, border-radius ${MD3_MOTION.spatial.default.css}, background-color ${MD3_MOTION.effects.default.css}, border-color ${MD3_MOTION.effects.default.css}`,
                        '&:before': {
                            display: 'none',
                        },
                        '&:first-of-type': {
                            borderTopLeftRadius: MD3_SHAPE.large,
                            borderTopRightRadius: MD3_SHAPE.large,
                        },
                        '&:last-of-type': {
                            borderBottomLeftRadius: MD3_SHAPE.large,
                            borderBottomRightRadius: MD3_SHAPE.large,
                        },
                        '&.Mui-expanded': {
                            backgroundColor: colors.surfaceContainer,
                            borderColor: colors.outline,
                            borderRadius: MD3_SHAPE.large,
                            marginBlock: 8,
                        },
                    },
                },
            },
            MuiAccordionSummary: {
                styleOverrides: {
                    expandIconWrapper: {
                        transition: `transform ${MD3_MOTION.spatial.default.css}`,
                    },
                },
            },
            MuiLinearProgress: {
                styleOverrides: {
                    root: ({ ownerState }) => {
                        const stopColor =
                            ownerState.color === 'secondary'
                                ? colors.secondary
                                : ownerState.color === 'error'
                                  ? colors.error
                                  : ownerState.color === 'warning'
                                    ? colors.warning
                                    : ownerState.color === 'success'
                                      ? colors.success
                                      : ownerState.color === 'info'
                                        ? colors.info
                                        : ownerState.color === 'inherit'
                                          ? 'currentColor'
                                          : colors.primary;
                        const showStopDot =
                            ownerState.variant === 'determinate' &&
                            (ownerState.value ?? 0) < 100;
                        return {
                            height: 4,
                            borderRadius: MD3_SHAPE.full,
                            backgroundColor: colors.secondaryContainer,
                            ...(showStopDot
                                ? {
                                      '&::after': {
                                          content: '""',
                                          position: 'absolute',
                                          top: 0,
                                          bottom: 0,
                                          insetInlineEnd: 0,
                                          height: '100%',
                                          aspectRatio: '1 / 1',
                                          backgroundImage: `radial-gradient(circle, ${stopColor} 0 1.85px, transparent 2.15px)`,
                                          pointerEvents: 'none',
                                      },
                                  }
                                : {}),
                        };
                    },
                    bar: {
                        borderRadius: MD3_SHAPE.full,
                    },
                },
            },
            MuiCircularProgress: {
                styleOverrides: {
                    circle: {
                        strokeLinecap: 'round',
                    },
                },
            },
            MuiSkeleton: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.surfaceContainerHighest,
                    },
                },
            },
            MuiSnackbarContent: {
                styleOverrides: {
                    root: {
                        backgroundColor: colors.inverseSurface,
                        color: colors.inverseOnSurface,
                        borderRadius: MD3_SHAPE.extraSmall,
                        paddingInline: 16,
                        boxShadow: `0 3px 10px 2px ${alpha(colors.shadow, isDark ? 0.45 : 0.2)}`,
                    },
                    action: {
                        color: colors.inversePrimary,
                        '& .MuiButton-root': {
                            color: colors.inversePrimary,
                        },
                    },
                },
            },
            // Letter avatars: primary / onPrimary in both modes (MUI's grey default and white initials on light MD3
            // roles were hard to read in dark mode); an avatar that sets only bgcolor: 'primary.main' stays readable
            MuiAvatar: {
                styleOverrides: {
                    colorDefault: {
                        backgroundColor: colors.primary,
                        color: colors.onPrimary,
                    },
                },
            },
            MuiBadge: {
                defaultProps: {
                    color: 'error',
                },
                styleOverrides: {
                    badge: {
                        minWidth: 16,
                        height: 16,
                        padding: '0 4px',
                        borderRadius: MD3_SHAPE.full,
                        fontSize: '0.6875rem',
                        fontWeight: 600,
                        lineHeight: 1,
                    },
                    dot: {
                        minWidth: 6,
                        width: 6,
                        height: 6,
                        padding: 0,
                        borderRadius: MD3_SHAPE.full,
                    },
                    colorError: {
                        backgroundColor: colors.error,
                        color: colors.onError,
                    },
                },
            },
            MuiDivider: {
                styleOverrides: {
                    root: {
                        borderColor: colors.outlineVariant,
                    },
                },
            },
        },
    });

    const mergedTheme = overrides
        ? createTheme(baseTheme, overrides)
        : baseTheme;

    return responsiveFontSizes(mergedTheme) as Md3Theme;
}
