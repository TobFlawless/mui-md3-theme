import Box from '@mui/material/Box';
import ButtonBase, { type ButtonBaseProps } from '@mui/material/ButtonBase';
import { alpha, useTheme } from '@mui/material/styles';
import type { MouseEvent, ReactNode } from 'react';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export interface Md3FilterChipProps extends Omit<
    ButtonBaseProps,
    'children' | 'onChange'
> {
    /** Chip label text. */
    label: ReactNode;
    /** Whether the filter chip is currently active/selected. */
    selected: boolean;
    /** Convenience toggle callback receiving the next selected boolean. */
    onChange?: (
        selected: boolean,
        event: MouseEvent<HTMLButtonElement>,
    ) => void;
    /** Optional leading icon shown while unselected (replaced by checkmark when selected unless `hideCheckmark`). */
    icon?: ReactNode;
    /** Optional trailing icon (e.g. dropdown chevron for menu filter chips). */
    trailingIcon?: ReactNode;
    /** Hide the built-in MD3 leading checkmark when selected. @default false */
    hideCheckmark?: boolean;
    /** Use the MD3 elevated surface style instead of an outlined border when unselected. @default false */
    elevated?: boolean;
}

function CheckSvg() {
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            data-testid="md3-filter-chip-check"
        >
            <path
                d="M9.55 18.2 3.65 12.3l1.625-1.625L9.55 14.95l9.175-9.175L20.35 7.4Z"
                fill="currentColor"
            />
        </svg>
    );
}

/**
 * Material Design 3 Filter Chip (`32dp` height, `8dp` corners).
 * Toggles between an outlined (or elevated) unselected state and a borderless
 * `secondaryContainer` / `onSecondaryContainer` selected state with a built-in
 * MD3 leading checkmark.
 */
export function Md3FilterChip({
    label,
    selected,
    onChange,
    onClick,
    icon,
    trailingIcon,
    hideCheckmark = false,
    elevated = false,
    disabled = false,
    className,
    sx,
    ...rest
}: Md3FilterChipProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;

    const onSurface = colors?.onSurface ?? theme.palette.text.primary;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const outlineVariant = colors?.outlineVariant ?? theme.palette.divider;
    const surfaceContainerLow =
        colors?.surfaceContainerLow ?? theme.palette.background.paper;
    const secondaryContainer =
        colors?.secondaryContainer ?? theme.palette.secondary.light;
    const onSecondaryContainer =
        colors?.onSecondaryContainer ?? theme.palette.secondary.contrastText;

    const leadingNode = selected ? hideCheckmark ? icon : <CheckSvg /> : icon;

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
            onChange?.(!selected, event);
        }
    };

    const bg = selected
        ? secondaryContainer
        : elevated
          ? surfaceContainerLow
          : 'transparent';
    const fg = selected ? onSecondaryContainer : onSurfaceVariant;
    const border = selected
        ? '1px solid transparent'
        : elevated
          ? '1px solid transparent'
          : `1px solid ${outlineVariant}`;

    const mergedClass = [
        'Md3FilterChip-root',
        selected ? 'Mui-selected' : '',
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <ButtonBase
            type="button"
            disabled={disabled}
            aria-pressed={selected}
            onClick={handleClick}
            className={mergedClass}
            sx={[
                {
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 32,
                    paddingLeft: leadingNode ? '8px' : '16px',
                    paddingRight: trailingIcon ? '8px' : '16px',
                    gap: '8px',
                    borderRadius: `${MD3_SHAPE.small}px`,
                    backgroundColor: bg,
                    color: fg,
                    border,
                    boxShadow:
                        elevated && !disabled ? theme.shadows[1] : 'none',
                    fontFamily: theme.typography.fontFamily,
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    lineHeight: 1.25,
                    letterSpacing: '0.01em',
                    whiteSpace: 'nowrap',
                    transition: `background-color ${effectsFast}, color ${effectsFast}, border-color ${effectsFast}, box-shadow ${effectsFast}, padding ${spatialFast}`,
                    '&:hover:not(.Mui-disabled)': {
                        backgroundColor: bg,
                        backgroundImage: `linear-gradient(${alpha(fg, 0.08)}, ${alpha(fg, 0.08)})`,
                        ...(elevated ? { boxShadow: theme.shadows[2] } : {}),
                    },
                    '&.Mui-focusVisible': {
                        outline: `2px solid ${colors?.primary ?? theme.palette.primary.main}`,
                        outlineOffset: 2,
                    },
                    '&.Mui-disabled': {
                        backgroundColor:
                            selected || elevated
                                ? alpha(onSurface, 0.12)
                                : 'transparent',
                        color: alpha(onSurface, 0.38),
                        borderColor:
                            !selected && !elevated
                                ? alpha(onSurface, 0.12)
                                : 'transparent',
                        boxShadow: 'none',
                    },
                    '& .Md3FilterChip-icon': {
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 18,
                        '& > svg': { fontSize: 18 },
                    },
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
            {...rest}
        >
            {leadingNode && (
                <Box component="span" className="Md3FilterChip-icon">
                    {leadingNode}
                </Box>
            )}
            <Box
                component="span"
                sx={{
                    textBoxTrim: 'trim-both',
                    textBoxEdge: 'cap alphabetic',
                }}
            >
                {label}
            </Box>
            {trailingIcon && (
                <Box component="span" className="Md3FilterChip-icon">
                    {trailingIcon}
                </Box>
            )}
        </ButtonBase>
    );
}

export default Md3FilterChip;
