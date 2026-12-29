import Box from '@mui/material/Box';
import Button, { type ButtonProps } from '@mui/material/Button';
import { alpha, useTheme, type Theme } from '@mui/material/styles';

export type Md3ProgressButtonMode = 'tonal-to-filled' | 'disabled-to-filled';

export interface Md3ProgressButtonProps extends Omit<ButtonProps, 'variant'> {
    /** Progress percentage from 0 to 100. */
    progress: number;
    /**
     * `'tonal-to-filled'` sweeps from an MD3 tonal pill to a filled pill (Google Maps auto-confirm style).
     * `'disabled-to-filled'` sweeps from a muted disabled pill to a filled pill (destructive safety delay).
     * @default 'tonal-to-filled'
     */
    progressMode?: Md3ProgressButtonMode;
}

type ButtonColor = NonNullable<ButtonProps['color']>;

function resolveButtonColors(
    theme: Theme,
    color: ButtonColor,
    progressMode: Md3ProgressButtonMode,
) {
    const isDark = theme.palette.mode === 'dark';
    const md3 = theme.md3?.colors;

    const paletteEntry =
        color === 'primary' ||
        color === 'secondary' ||
        color === 'error' ||
        color === 'warning' ||
        color === 'info' ||
        color === 'success'
            ? theme.palette[color]
            : theme.palette.primary;

    const filledBg = paletteEntry.main;
    const filledFg = paletteEntry.contrastText;

    if (progressMode === 'disabled-to-filled') {
        const onSurface = md3?.onSurface ?? theme.palette.text.primary;
        return {
            baseBg: alpha(onSurface, 0.12),
            baseFg: alpha(onSurface, 0.5),
            filledBg,
            filledFg,
        };
    }

    if (md3) {
        if (color === 'primary') {
            return {
                baseBg: md3.primaryContainer,
                baseFg: md3.onPrimaryContainer,
                filledBg,
                filledFg,
            };
        }
        if (color === 'secondary') {
            return {
                baseBg: md3.secondaryContainer,
                baseFg: md3.onSecondaryContainer,
                filledBg,
                filledFg,
            };
        }
        if (color === 'error') {
            return {
                baseBg: md3.errorContainer,
                baseFg: md3.onErrorContainer,
                filledBg,
                filledFg,
            };
        }
    }

    return {
        baseBg: alpha(filledBg, isDark ? 0.24 : 0.16),
        baseFg: isDark ? theme.palette.text.primary : paletteEntry.dark,
        filledBg,
        filledFg,
    };
}

/**
 * Pill-shaped MD3 button that sweeps left-to-right from a tonal or muted disabled base
 * into a fully filled button as `progress` moves from 0 to 100.
 *
 * Keeps a stable DOM structure and skips background-color fade transitions on completion
 * so the 99% -> 100% handoff is completely flicker- and shift-free.
 */
export function Md3ProgressButton({
    progress,
    progressMode = 'tonal-to-filled',
    color = 'primary',
    disabled,
    loading,
    startIcon,
    endIcon,
    children,
    sx,
    ...rest
}: Md3ProgressButtonProps) {
    const theme = useTheme();
    const clamped = Math.max(0, Math.min(100, progress));
    const isComplete = clamped >= 100;
    const showSweepOverlay = !loading && !isComplete && clamped > 0;
    const { baseBg, baseFg, filledBg, filledFg } = resolveButtonColors(
        theme,
        color,
        progressMode,
    );

    const content = (
        <Box
            component="span"
            sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                position: 'relative',
                zIndex: 1,
            }}
        >
            {startIcon && (
                <Box
                    component="span"
                    sx={{
                        display: 'inline-flex',
                        ml: -0.5,
                        '& > *:first-of-type': { fontSize: 20 },
                    }}
                >
                    {startIcon}
                </Box>
            )}
            <span>{children}</span>
            {endIcon && (
                <Box
                    component="span"
                    sx={{
                        display: 'inline-flex',
                        mr: -0.5,
                        '& > *:first-of-type': { fontSize: 20 },
                    }}
                >
                    {endIcon}
                </Box>
            )}
        </Box>
    );

    return (
        <Button
            variant="contained"
            color={color}
            disabled={disabled}
            loading={loading}
            sx={[
                {
                    position: 'relative',
                    overflow: 'hidden',
                    // Prevent a 150ms fade from baseBg -> filledBg when the sweep finishes at 100%
                    transition:
                        'box-shadow 150ms cubic-bezier(0.2, 0, 0, 1), border-radius 200ms cubic-bezier(0.42, 1.67, 0.21, 0.9), transform 200ms cubic-bezier(0.42, 1.67, 0.21, 0.9)',
                    ...(!loading && !isComplete
                        ? {
                              backgroundColor: baseBg,
                              color: baseFg,
                              '&:hover': {
                                  backgroundColor: baseBg,
                              },
                              '&.Mui-disabled': {
                                  backgroundColor: baseBg,
                                  color: baseFg,
                              },
                          }
                        : {}),
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
            {...rest}
        >
            {content}
            {showSweepOverlay && (
                <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        // Same padding as the button, so the copy of the content wraps and sits exactly like the
                        // content below (on narrow screens the label breaks into two lines)
                        padding: 'inherit',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: filledBg,
                        color: filledFg,
                        pointerEvents: 'none',
                        zIndex: 2,
                        clipPath: `inset(0 ${100 - clamped}% 0 0)`,
                        willChange: 'clip-path',
                    }}
                >
                    {content}
                </Box>
            )}
        </Button>
    );
}

export default Md3ProgressButton;
