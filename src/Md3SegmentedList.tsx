import Box from '@mui/material/Box';
import ButtonBase, { type ButtonBaseProps } from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import {
    alpha,
    useTheme,
    type SxProps,
    type Theme,
} from '@mui/material/styles';
import type { ElementType, ReactNode } from 'react';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export interface Md3SegmentedListProps {
    children: ReactNode;
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

/**
 * Material Design 3 Expressive Segmented List container.
 * Renders stacked rounded items separated by `2dp` gaps where the first and last
 * items have `16dp` outer corners, inner seams have `4dp` corners, and selected
 * items smoothly morph all corners to `16dp`.
 */
export function Md3SegmentedList({
    children,
    'aria-label': ariaLabel,
    sx,
}: Md3SegmentedListProps) {
    return (
        <Box
            role="list"
            aria-label={ariaLabel}
            className="Md3SegmentedList-root"
            sx={[
                {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    '& > .Md3SegmentedListItem-root': {
                        borderRadius: `${MD3_SHAPE.extraSmall}px`,
                    },
                    '& > .Md3SegmentedListItem-root:first-of-type': {
                        borderTopLeftRadius: `${MD3_SHAPE.large}px`,
                        borderTopRightRadius: `${MD3_SHAPE.large}px`,
                    },
                    '& > .Md3SegmentedListItem-root:last-of-type': {
                        borderBottomLeftRadius: `${MD3_SHAPE.large}px`,
                        borderBottomRightRadius: `${MD3_SHAPE.large}px`,
                    },
                    '& > .Md3SegmentedListItem-root.Mui-selected': {
                        borderRadius: `${MD3_SHAPE.large}px`,
                    },
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            {children}
        </Box>
    );
}

export interface Md3SegmentedListItemProps extends Omit<
    ButtonBaseProps,
    'children'
> {
    /** Primary headline text. */
    headline: ReactNode;
    /** Optional secondary supporting text. */
    supportingText?: ReactNode;
    /** Optional leading icon, avatar, or thumbnail. */
    leading?: ReactNode;
    /** Optional trailing metadata, badge, switch, or icon. */
    trailing?: ReactNode;
    /** Highlight item with M3 Expressive `secondaryContainer` fill & rounded morph. */
    selected?: boolean;
    /** Render as a link or custom element (defaults to `'button'` when `onClick`/`href` is present, else `'div'`). */
    component?: ElementType;
    href?: string;
}

/**
 * Individual row inside an `Md3SegmentedList`.
 */
export function Md3SegmentedListItem({
    headline,
    supportingText,
    leading,
    trailing,
    selected = false,
    disabled = false,
    onClick,
    href,
    component,
    className,
    sx,
    ...rest
}: Md3SegmentedListItemProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;

    const surfaceBg =
        colors?.surfaceContainerLow ?? theme.palette.background.paper;
    const onSurface = colors?.onSurface ?? theme.palette.text.primary;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const secondaryContainer =
        colors?.secondaryContainer ?? theme.palette.secondary.light;
    const onSecondaryContainer =
        colors?.onSecondaryContainer ?? theme.palette.secondary.contrastText;

    const interactive = Boolean(onClick || href || component);
    const mergedClass = [
        'Md3SegmentedListItem-root',
        selected ? 'Mui-selected' : '',
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');

    const sharedSx = [
        {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            textAlign: 'left',
            width: '100%',
            minHeight: supportingText ? 72 : 56,
            padding: '12px 16px',
            gap: '16px',
            boxSizing: 'border-box',
            textDecoration: 'none',
            backgroundColor: selected ? secondaryContainer : surfaceBg,
            color: selected ? onSecondaryContainer : onSurface,
            transition: `background-color ${effectsFast}, color ${effectsFast}, border-radius ${spatialFast}`,
            ...(interactive
                ? {
                      '&:hover:not(.Mui-disabled)': {
                          backgroundColor: selected
                              ? secondaryContainer
                              : surfaceBg,
                          backgroundImage: `linear-gradient(${alpha(selected ? onSecondaryContainer : onSurface, 0.08)}, ${alpha(selected ? onSecondaryContainer : onSurface, 0.08)})`,
                      },
                  }
                : {}),
            '&.Mui-disabled': {
                opacity: 0.38,
            },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
    ];

    const body = (
        <>
            {leading && (
                <Box
                    component="span"
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: selected
                            ? onSecondaryContainer
                            : onSurfaceVariant,
                        flexShrink: 0,
                    }}
                >
                    {leading}
                </Box>
            )}
            <Box sx={{ flex: 1, minWidth: 0 }}>
                {typeof headline === 'string' ? (
                    <Typography
                        variant="body1"
                        component="div"
                        sx={{ fontWeight: 500, color: 'inherit' }}
                        noWrap
                    >
                        {headline}
                    </Typography>
                ) : (
                    headline
                )}
                {supportingText &&
                    (typeof supportingText === 'string' ? (
                        <Typography
                            variant="body2"
                            component="div"
                            sx={{
                                color: selected
                                    ? alpha(onSecondaryContainer, 0.85)
                                    : onSurfaceVariant,
                            }}
                        >
                            {supportingText}
                        </Typography>
                    ) : (
                        supportingText
                    ))}
            </Box>
            {trailing && (
                <Box
                    component="span"
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        color: selected
                            ? onSecondaryContainer
                            : onSurfaceVariant,
                        flexShrink: 0,
                    }}
                >
                    {trailing}
                </Box>
            )}
        </>
    );

    if (!interactive) {
        return (
            <Box role="listitem" className={mergedClass} sx={sharedSx}>
                {body}
            </Box>
        );
    }

    return (
        <ButtonBase
            component={component ?? (href ? 'a' : 'button')}
            href={href}
            disabled={disabled}
            onClick={onClick}
            aria-current={selected ? 'true' : undefined}
            className={mergedClass}
            sx={sharedSx}
            {...rest}
        >
            {body}
        </ButtonBase>
    );
}

export default Md3SegmentedList;
