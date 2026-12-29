import IconButton, { type IconButtonProps } from '@mui/material/IconButton';
import { alpha, useTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';
import {
    MD3_MOTION,
    MD3_PILL_ANIMATABLE_RADIUS,
    MD3_SHAPE,
} from './md3Tokens.js';

export type Md3IconButtonVariant = 'standard' | 'filled' | 'tonal' | 'outlined';
export type Md3IconButtonShape = 'round' | 'square';

export interface Md3IconButtonProps extends Omit<IconButtonProps, 'children'> {
    /** MD3 icon button visual variant. @default 'standard' */
    variant?: Md3IconButtonVariant;
    /** Base container shape (toggles to the opposite shape when `selected`). @default 'round' */
    shape?: Md3IconButtonShape;
    /** Optional toggle selection state (sets `aria-pressed` and morphs shape per M3 Expressive). */
    selected?: boolean;
    /** Optional icon rendered when `selected` is `true` (falls back to `children`). */
    selectedIcon?: ReactNode;
    children: ReactNode;
}

/**
 * Material Design 3 Expressive Icon Button supporting `standard`, `filled`, `tonal`,
 * and `outlined` variants, toggleable selection with `aria-pressed`, and M3 Expressive
 * round ↔ square corner morphing on selection and press.
 */
export function Md3IconButton({
    variant = 'standard',
    shape = 'round',
    selected,
    selectedIcon,
    children,
    size = 'medium',
    sx,
    ...rest
}: Md3IconButtonProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;

    const isToggle = selected !== undefined;
    const isSelected = Boolean(selected);

    const primary = colors?.primary ?? theme.palette.primary.main;
    const onPrimary = colors?.onPrimary ?? theme.palette.primary.contrastText;
    const secondaryContainer =
        colors?.secondaryContainer ?? theme.palette.secondary.light;
    const onSecondaryContainer =
        colors?.onSecondaryContainer ?? theme.palette.secondary.contrastText;
    const surfaceContainerHighest =
        colors?.surfaceContainerHighest ?? theme.palette.action.hover;
    const onSurface = colors?.onSurface ?? theme.palette.text.primary;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const outline = colors?.outline ?? theme.palette.divider;
    const inverseSurface = colors?.inverseSurface ?? theme.palette.text.primary;
    const inverseOnSurface =
        colors?.inverseOnSurface ?? theme.palette.background.default;

    const dimension = size === 'small' ? 32 : size === 'large' ? 48 : 40;
    const squareRadius = size === 'small' ? MD3_SHAPE.small : MD3_SHAPE.medium;
    const pressedRadius =
        size === 'small' ? MD3_SHAPE.extraSmall : MD3_SHAPE.small;

    const restRadius =
        shape === 'square'
            ? isSelected
                ? MD3_PILL_ANIMATABLE_RADIUS
                : squareRadius
            : isSelected
              ? squareRadius
              : MD3_PILL_ANIMATABLE_RADIUS;

    let bg = 'transparent';
    let fg = onSurfaceVariant;
    let border = 'none';
    let hoverOverlay = alpha(onSurfaceVariant, 0.08);

    if (variant === 'standard') {
        fg = isSelected ? primary : onSurfaceVariant;
        hoverOverlay = alpha(fg, 0.08);
    } else if (variant === 'filled') {
        if (isToggle && !isSelected) {
            bg = surfaceContainerHighest;
            fg = primary;
            hoverOverlay = alpha(primary, 0.08);
        } else {
            bg = primary;
            fg = onPrimary;
            hoverOverlay = alpha(onPrimary, 0.08);
        }
    } else if (variant === 'tonal') {
        if (isToggle && !isSelected) {
            bg = surfaceContainerHighest;
            fg = onSurfaceVariant;
            hoverOverlay = alpha(onSurfaceVariant, 0.08);
        } else {
            bg = secondaryContainer;
            fg = onSecondaryContainer;
            hoverOverlay = alpha(onSecondaryContainer, 0.08);
        }
    } else if (variant === 'outlined') {
        if (isSelected) {
            bg = inverseSurface;
            fg = inverseOnSurface;
            border = `1px solid ${inverseSurface}`;
            hoverOverlay = alpha(inverseOnSurface, 0.08);
        } else {
            bg = 'transparent';
            fg = onSurfaceVariant;
            border = `1px solid ${outline}`;
            hoverOverlay = alpha(onSurfaceVariant, 0.08);
        }
    }

    return (
        <IconButton
            size={size}
            aria-pressed={isToggle ? isSelected : undefined}
            className={isSelected ? 'Mui-selected' : undefined}
            sx={[
                {
                    width: dimension,
                    height: dimension,
                    borderRadius: restRadius,
                    backgroundColor: bg,
                    color: fg,
                    border,
                    transition: `background-color ${effectsFast}, color ${effectsFast}, border-color ${effectsFast}, border-radius ${spatialFast}`,
                    '&:hover:not(.Mui-disabled)': {
                        backgroundColor: bg,
                        backgroundImage: `linear-gradient(${hoverOverlay}, ${hoverOverlay})`,
                    },
                    '&:active:not(.Mui-disabled)': {
                        borderRadius: pressedRadius,
                    },
                    '&.Mui-disabled': {
                        backgroundColor:
                            variant === 'standard' || variant === 'outlined'
                                ? 'transparent'
                                : alpha(onSurface, 0.12),
                        color: alpha(onSurface, 0.38),
                        borderColor:
                            variant === 'outlined'
                                ? alpha(onSurface, 0.12)
                                : undefined,
                    },
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
            {...rest}
        >
            {isSelected && selectedIcon ? selectedIcon : children}
        </IconButton>
    );
}

export default Md3IconButton;
