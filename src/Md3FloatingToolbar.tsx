import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import type { ReactNode } from 'react';
import { MD3_SHAPE } from './md3Tokens.js';

export type Md3FloatingToolbarVariant = 'standard' | 'vibrant';
export type Md3FloatingToolbarOrientation = 'horizontal' | 'vertical';

export interface Md3FloatingToolbarProps {
    /** Toolbar action controls (e.g. `Md3IconButton`, `IconButton`, `Button`). */
    children: ReactNode;
    /**
     * `'standard'` uses `surfaceContainerHigh` / `onSurface`.
     * `'vibrant'` uses `primaryContainer` / `onPrimaryContainer` for high emphasis.
     * @default 'standard'
     */
    variant?: Md3FloatingToolbarVariant;
    /** Layout axis of the toolbar pill. @default 'horizontal' */
    orientation?: Md3FloatingToolbarOrientation;
    /** Optional companion FAB rendered beside the floating toolbar pill. */
    fab?: ReactNode;
    /** Accessible toolbar label. @default 'Toolbar' */
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

/**
 * Material Design 3 Expressive Floating Toolbar: a pill-shaped elevated action bar
 * (`standard` surface or `vibrant` primary container) with an optional companion FAB.
 */
export function Md3FloatingToolbar({
    children,
    variant = 'standard',
    orientation = 'horizontal',
    fab,
    'aria-label': ariaLabel = 'Toolbar',
    sx,
}: Md3FloatingToolbarProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const isVertical = orientation === 'vertical';

    const bg =
        variant === 'vibrant'
            ? (colors?.primaryContainer ?? theme.palette.primary.light)
            : (colors?.surfaceContainerHigh ?? theme.palette.background.paper);
    const fg =
        variant === 'vibrant'
            ? (colors?.onPrimaryContainer ?? theme.palette.primary.contrastText)
            : (colors?.onSurface ?? theme.palette.text.primary);

    return (
        <Box
            className="Md3FloatingToolbar-wrapper"
            sx={[
                {
                    display: 'inline-flex',
                    flexDirection: isVertical ? 'column' : 'row',
                    alignItems: 'center',
                    gap: '8px',
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Box
                role="toolbar"
                aria-label={ariaLabel}
                aria-orientation={orientation}
                className="Md3FloatingToolbar-root"
                data-variant={variant}
                sx={{
                    display: 'inline-flex',
                    flexDirection: isVertical ? 'column' : 'row',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '8px',
                    minHeight: isVertical ? undefined : 64,
                    minWidth: isVertical ? 64 : undefined,
                    borderRadius: MD3_SHAPE.full,
                    backgroundColor: bg,
                    color: fg,
                    border:
                        variant === 'standard'
                            ? `1px solid ${colors?.outlineVariant ?? theme.palette.divider}`
                            : 'none',
                    boxShadow: theme.shadows[3],
                    boxSizing: 'border-box',
                    '& .MuiIconButton-root': {
                        color: 'inherit',
                    },
                }}
            >
                {children}
            </Box>
            {fab && (
                <Box
                    className="Md3FloatingToolbar-fab"
                    sx={{ display: 'inline-flex', flexShrink: 0 }}
                >
                    {fab}
                </Box>
            )}
        </Box>
    );
}

export default Md3FloatingToolbar;
