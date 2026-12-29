import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tooltip, { type TooltipProps } from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import type { ReactElement, ReactNode } from 'react';
import { MD3_SHAPE } from './md3Tokens.js';

export interface Md3RichTooltipProps extends Omit<
    TooltipProps,
    'title' | 'children'
> {
    /** Optional heading shown above `description` (`titleSmall`). */
    subhead?: ReactNode;
    /** Main explanatory body copy (`bodyMedium`). */
    description: ReactNode;
    /** Optional interactive action buttons or links rendered along the bottom edge. */
    actions?: ReactNode;
    /** Trigger element (must accept ref & ARIA/event props). */
    children: ReactElement;
    sx?: SxProps<Theme>;
}

/**
 * Material Design 3 Rich Tooltip: an elevated `surfaceContainer` card (`12dp` corners,
 * `maxWidth: 312px`) with optional `subhead`, supporting `description`, and interactive
 * `actions` that remain clickable while hovered or focused.
 */
export function Md3RichTooltip({
    subhead,
    description,
    actions,
    children,
    placement = 'bottom',
    enterDelay = 250,
    leaveDelay = 150,
    describeChild = true,
    slotProps,
    sx,
    ...rest
}: Md3RichTooltipProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const surfaceBg =
        colors?.surfaceContainer ?? theme.palette.background.paper;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const outlineVariant = colors?.outlineVariant ?? theme.palette.divider;

    const content = (
        <Box className="Md3RichTooltip-content">
            {subhead && (
                <Typography
                    variant="subtitle2"
                    component="div"
                    sx={{
                        fontWeight: 600,
                        color: onSurfaceVariant,
                        mb: 0.5,
                    }}
                >
                    {subhead}
                </Typography>
            )}
            <Typography
                variant="body2"
                component="div"
                sx={{ color: onSurfaceVariant, lineHeight: 1.45 }}
            >
                {description}
            </Typography>
            {actions && (
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        mt: 1.5,
                        ml: -1,
                        alignItems: 'center',
                    }}
                >
                    {actions}
                </Stack>
            )}
        </Box>
    );

    const externalTooltipSlot =
        typeof slotProps?.tooltip === 'function'
            ? undefined
            : slotProps?.tooltip;

    return (
        <Tooltip
            title={content}
            placement={placement}
            enterDelay={enterDelay}
            leaveDelay={leaveDelay}
            describeChild={describeChild}
            disableInteractive={false}
            slotProps={{
                ...slotProps,
                tooltip: {
                    ...externalTooltipSlot,
                    sx: [
                        {
                            backgroundColor: surfaceBg,
                            color: onSurfaceVariant,
                            borderRadius: `${MD3_SHAPE.medium}px`,
                            border: `1px solid ${outlineVariant}`,
                            boxShadow: theme.shadows[2],
                            padding: '12px 16px',
                            maxWidth: 312,
                            fontSize: '0.875rem',
                        },
                        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
                    ],
                },
            }}
            {...rest}
        >
            {children}
        </Tooltip>
    );
}

export default Md3RichTooltip;
