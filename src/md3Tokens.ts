import {
    Hct,
    SchemeTonalSpot,
    TonalPalette,
    argbFromHex,
    hexFromArgb,
} from '@material/material-color-utilities';
import type { PaletteMode } from '@mui/material';

/** Default TSS primary seed color (Graphite / steel-blue). */
export const TSS_DEFAULT_SEED = '#455a64';
/** Default TSS secondary accent color (high-contrast cobalt-indigo). */
export const TSS_DEFAULT_SECONDARY = '#4355b9';
export const DEFAULT_MD3_SEED = TSS_DEFAULT_SEED;
/** Seed of the warning tonal palette (amber). */
export const DEFAULT_MD3_WARNING_SEED = '#f9a825';
/** Seed of the success tonal palette (green). */
export const DEFAULT_MD3_SUCCESS_SEED = '#2e7d32';

/**
 * Seeds for the status colors. Each one becomes an MD3 tonal palette with the same
 * four roles as `error` (color, onColor, container, onContainer). They are not
 * harmonized with the brand seed: shifting their hue toward the brand would move
 * warning toward error on many seeds, and status colors must stay recognizable.
 */
export interface Md3StatusSeeds {
    /** @default DEFAULT_MD3_WARNING_SEED */
    warning?: string;
    /** @default DEFAULT_MD3_SUCCESS_SEED */
    success?: string;
    /** Without a seed, info uses the primary roles. */
    info?: string;
}

export interface Md3ColorRoles {
    /** Original validated tenant brand seed (useful for brand-colored chrome like AppBar). */
    brandPrimary: string;
    primary: string;
    onPrimary: string;
    primaryContainer: string;
    onPrimaryContainer: string;
    secondary: string;
    onSecondary: string;
    secondaryContainer: string;
    onSecondaryContainer: string;
    tertiary: string;
    onTertiary: string;
    tertiaryContainer: string;
    onTertiaryContainer: string;
    error: string;
    onError: string;
    errorContainer: string;
    onErrorContainer: string;
    warning: string;
    onWarning: string;
    warningContainer: string;
    onWarningContainer: string;
    success: string;
    onSuccess: string;
    successContainer: string;
    onSuccessContainer: string;
    /** Same as the primary roles unless an info seed is given. */
    info: string;
    onInfo: string;
    infoContainer: string;
    onInfoContainer: string;
    surface: string;
    surfaceDim: string;
    surfaceBright: string;
    surfaceContainerLowest: string;
    surfaceContainerLow: string;
    surfaceContainer: string;
    surfaceContainerHigh: string;
    surfaceContainerHighest: string;
    onSurface: string;
    onSurfaceVariant: string;
    outline: string;
    outlineVariant: string;
    inverseSurface: string;
    inverseOnSurface: string;
    inversePrimary: string;
    scrim: string;
    shadow: string;
}

export interface Md3ShapeTokens {
    none: number;
    extraSmall: number;
    small: number;
    medium: number;
    large: number;
    extraLarge: number;
    full: number;
}

export interface Md3MotionPreset {
    easing: string;
    duration: number;
    /** Ready-to-use CSS shorthand `<duration>ms <easing>` */
    css: string;
}

export interface Md3MotionTokens {
    easing: {
        standard: string;
        emphasized: string;
        emphasizedDecelerate: string;
        emphasizedAccelerate: string;
        expressiveFastSpatial: string;
        expressiveDefaultSpatial: string;
        expressiveSlowSpatial: string;
        expressiveFastEffects: string;
        expressiveDefaultEffects: string;
        expressiveSlowEffects: string;
    };
    duration: {
        short: number;
        medium: number;
        long: number;
    };
    /** M3 Expressive spatial springs (overshoot) for position, size, and shape changes. */
    spatial: {
        fast: Md3MotionPreset;
        default: Md3MotionPreset;
        slow: Md3MotionPreset;
    };
    /** M3 Expressive effects curves (no overshoot) for color, opacity, and elevation changes. */
    effects: {
        fast: Md3MotionPreset;
        default: Md3MotionPreset;
        slow: Md3MotionPreset;
    };
}

export const MD3_SHAPE: Md3ShapeTokens = {
    none: 0,
    extraSmall: 4,
    small: 8,
    medium: 12,
    large: 16,
    extraLarge: 28,
    full: 9999,
};

/**
 * Animatable pill corner radius (in px) for buttons and segmented controls.
 * Using 24px instead of 9999px produces an identical pill silhouette up to 48px tall
 * while allowing CSS transitions (e.g. 24px -> 8px on press) to interpolate smoothly from t=0ms
 * instead of snapping in the final millisecond.
 */
export const MD3_PILL_ANIMATABLE_RADIUS = 24;

/**
 * How long a loading button looks unchanged before it shows its progress. Apps set `loading` while a click is
 * handled; a short request then never makes the button flicker. MUI disables a loading button, so it keeps its
 * colors instead of the disabled look; `disabled` alone still shows the disabled look at once.
 */
export const MD3_LOADING_DELAY_MS = 400;

const FAST_SPATIAL = 'cubic-bezier(0.42, 1.67, 0.21, 0.9)';
const DEFAULT_SPATIAL = 'cubic-bezier(0.38, 1.21, 0.22, 1)';
const SLOW_SPATIAL = 'cubic-bezier(0.39, 1.29, 0.35, 0.98)';
const FAST_EFFECTS = 'cubic-bezier(0.31, 0.94, 0.34, 1)';
const DEFAULT_EFFECTS = 'cubic-bezier(0.34, 0.8, 0.34, 1)';
const SLOW_EFFECTS = 'cubic-bezier(0.34, 0.88, 0.34, 1)';

export const MD3_MOTION: Md3MotionTokens = {
    easing: {
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
        emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
        emphasizedDecelerate: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
        emphasizedAccelerate: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
        expressiveFastSpatial: FAST_SPATIAL,
        expressiveDefaultSpatial: DEFAULT_SPATIAL,
        expressiveSlowSpatial: SLOW_SPATIAL,
        expressiveFastEffects: FAST_EFFECTS,
        expressiveDefaultEffects: DEFAULT_EFFECTS,
        expressiveSlowEffects: SLOW_EFFECTS,
    },
    duration: {
        short: 150,
        medium: 250,
        long: 400,
    },
    spatial: {
        fast: {
            easing: FAST_SPATIAL,
            duration: 220,
            css: `220ms ${FAST_SPATIAL}`,
        },
        default: {
            easing: DEFAULT_SPATIAL,
            duration: 360,
            css: `360ms ${DEFAULT_SPATIAL}`,
        },
        slow: {
            easing: SLOW_SPATIAL,
            duration: 500,
            css: `500ms ${SLOW_SPATIAL}`,
        },
    },
    effects: {
        fast: {
            easing: FAST_EFFECTS,
            duration: 150,
            css: `150ms ${FAST_EFFECTS}`,
        },
        default: {
            easing: DEFAULT_EFFECTS,
            duration: 220,
            css: `220ms ${DEFAULT_EFFECTS}`,
        },
        slow: {
            easing: SLOW_EFFECTS,
            duration: 320,
            css: `320ms ${SLOW_EFFECTS}`,
        },
    },
};

const HEX_SHORT_RE = /^#([0-9a-f]{3})$/i;
const HEX_FULL_RE = /^#([0-9a-f]{6})$/i;

export function normalizeHexColor(
    input: string | undefined | null,
    fallback: string,
): string {
    if (!input) {
        return fallback;
    }
    const trimmed = input.trim();
    if (HEX_FULL_RE.test(trimmed)) {
        return trimmed.toLowerCase();
    }
    const shortMatch = HEX_SHORT_RE.exec(trimmed);
    if (shortMatch) {
        const [r, g, b] = shortMatch[1].split('');
        return `#${r}${r}${g}${g}${b}${b}`.toLowerCase();
    }
    return fallback;
}

interface Md3TonalRoles {
    color: string;
    onColor: string;
    container: string;
    onContainer: string;
}

/**
 * The four MD3 roles of a custom color (like MD3 custom colors: chroma at least 48,
 * tones 40/100/90/10 in light and 80/20/30/90 in dark).
 */
function statusRoles(seed: string, isDark: boolean): Md3TonalRoles {
    const hct = Hct.fromInt(argbFromHex(seed));
    const palette = TonalPalette.fromHueAndChroma(
        hct.hue,
        Math.max(48, hct.chroma),
    );
    const t = (tone: number) => hexFromArgb(palette.tone(tone));
    return isDark
        ? { color: t(80), onColor: t(20), container: t(30), onContainer: t(90) }
        : {
              color: t(40),
              onColor: t(100),
              container: t(90),
              onContainer: t(10),
          };
}

/**
 * Generates Material Design 3 tonal color roles from a tenant seed color.
 * Uses the standard 2021 MD3 color spec so tonal containers (e.g. errorContainer, primaryContainer)
 * stay soft (tone 90 in light, tone 30 in dark) with high text/icon contrast for alerts and surfaces.
 * If an explicit secondary brand color is supplied, its tonal palette is derived in HCT space so both
 * light and dark modes preserve accessible contrast while keeping the brand accent recognizable.
 * Warning and success (and info, if seeded) get their own tonal palettes with the same roles as error.
 */
export function generateMd3ColorRoles(
    primarySeed: string,
    mode: PaletteMode,
    secondarySeed?: string,
    statusSeeds?: Md3StatusSeeds,
): Md3ColorRoles {
    const safePrimary = normalizeHexColor(primarySeed, DEFAULT_MD3_SEED);
    const isDark = mode === 'dark';

    const scheme = new SchemeTonalSpot(
        Hct.fromInt(argbFromHex(safePrimary)),
        isDark,
        0.0,
        '2021',
    );

    const hasCustomSecondary = Boolean(
        secondarySeed &&
        normalizeHexColor(secondarySeed, '') !== '' &&
        normalizeHexColor(secondarySeed, '') !== safePrimary,
    );

    let secondary = hexFromArgb(scheme.secondary);
    let onSecondary = hexFromArgb(scheme.onSecondary);
    let secondaryContainer = hexFromArgb(scheme.secondaryContainer);
    let onSecondaryContainer = hexFromArgb(scheme.onSecondaryContainer);

    if (hasCustomSecondary && secondarySeed) {
        const safeSecondary = normalizeHexColor(secondarySeed, safePrimary);
        const palette = TonalPalette.fromInt(argbFromHex(safeSecondary));
        if (isDark) {
            secondary = hexFromArgb(palette.tone(80));
            onSecondary = hexFromArgb(palette.tone(20));
            secondaryContainer = hexFromArgb(palette.tone(30));
            onSecondaryContainer = hexFromArgb(palette.tone(90));
        } else {
            secondary = hexFromArgb(palette.tone(40));
            onSecondary = hexFromArgb(palette.tone(100));
            secondaryContainer = hexFromArgb(palette.tone(90));
            onSecondaryContainer = hexFromArgb(palette.tone(10));
        }
    }

    const warning = statusRoles(
        normalizeHexColor(statusSeeds?.warning, DEFAULT_MD3_WARNING_SEED),
        isDark,
    );
    const success = statusRoles(
        normalizeHexColor(statusSeeds?.success, DEFAULT_MD3_SUCCESS_SEED),
        isDark,
    );
    const infoSeed = normalizeHexColor(statusSeeds?.info, '');
    const info: Md3TonalRoles = infoSeed
        ? statusRoles(infoSeed, isDark)
        : {
              color: hexFromArgb(scheme.primary),
              onColor: hexFromArgb(scheme.onPrimary),
              container: hexFromArgb(scheme.primaryContainer),
              onContainer: hexFromArgb(scheme.onPrimaryContainer),
          };

    return {
        brandPrimary: safePrimary,
        primary: hexFromArgb(scheme.primary),
        onPrimary: hexFromArgb(scheme.onPrimary),
        primaryContainer: hexFromArgb(scheme.primaryContainer),
        onPrimaryContainer: hexFromArgb(scheme.onPrimaryContainer),
        secondary,
        onSecondary,
        secondaryContainer,
        onSecondaryContainer,
        tertiary: hexFromArgb(scheme.tertiary),
        onTertiary: hexFromArgb(scheme.onTertiary),
        tertiaryContainer: hexFromArgb(scheme.tertiaryContainer),
        onTertiaryContainer: hexFromArgb(scheme.onTertiaryContainer),
        error: hexFromArgb(scheme.error),
        onError: hexFromArgb(scheme.onError),
        errorContainer: hexFromArgb(scheme.errorContainer),
        onErrorContainer: hexFromArgb(scheme.onErrorContainer),
        warning: warning.color,
        onWarning: warning.onColor,
        warningContainer: warning.container,
        onWarningContainer: warning.onContainer,
        success: success.color,
        onSuccess: success.onColor,
        successContainer: success.container,
        onSuccessContainer: success.onContainer,
        info: info.color,
        onInfo: info.onColor,
        infoContainer: info.container,
        onInfoContainer: info.onContainer,
        surface: hexFromArgb(scheme.surface),
        surfaceDim: hexFromArgb(scheme.surfaceDim),
        surfaceBright: hexFromArgb(scheme.surfaceBright),
        surfaceContainerLowest: hexFromArgb(scheme.surfaceContainerLowest),
        surfaceContainerLow: hexFromArgb(scheme.surfaceContainerLow),
        surfaceContainer: hexFromArgb(scheme.surfaceContainer),
        surfaceContainerHigh: hexFromArgb(scheme.surfaceContainerHigh),
        surfaceContainerHighest: hexFromArgb(scheme.surfaceContainerHighest),
        onSurface: hexFromArgb(scheme.onSurface),
        onSurfaceVariant: hexFromArgb(scheme.onSurfaceVariant),
        outline: hexFromArgb(scheme.outline),
        outlineVariant: hexFromArgb(scheme.outlineVariant),
        inverseSurface: hexFromArgb(scheme.inverseSurface),
        inverseOnSurface: hexFromArgb(scheme.inverseOnSurface),
        inversePrimary: hexFromArgb(scheme.inversePrimary),
        scrim: hexFromArgb(scheme.scrim),
        shadow: hexFromArgb(scheme.shadow),
    };
}
