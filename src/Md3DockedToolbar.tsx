import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import type { ReactNode } from 'react';

export type Md3DockedToolbarPosition = 'static' | 'sticky' | 'fixed';

export interface Md3DockedToolbarProps {
    /** Toolbar action controls distributed along the bottom bar. */
    children: ReactNode;
    /** Optional trailing FAB slot pinned to the end of the docked toolbar. */
    fab?: ReactNode;
    /** Positioning behavior. @default 'static' */
    position?: Md3DockedToolbarPosition;
    /** Horizontal alignment / distribution of actions. @default 'space-evenly' */
    justify?: 'space-evenly' | 'space-between' | 'flex-start' | 'center';
    /** Accessible toolbar label. @default 'Toolbar' */
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

/**
 * Material Design 3 Expressive Docked Toolbar (`64dp` full-width `surfaceContainer`
 * bar with `outlineVariant` top border, evenly distributed action controls, optional
 * trailing FAB slot, and mobile safe-area inset padding).
 */
export function Md3DockedToolbar({
    children,
    fab,
    position = 'static',
    justify = 'space-evenly',
    'aria-label': ariaLabel = 'Toolbar',
    sx,
}: Md3DockedToolbarProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const bg = colors?.surfaceContainer ?? theme.palette.background.paper;
    const fg = colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const borderColor = colors?.outlineVariant ?? theme.palette.divider;

    return (
        <Box
            role="toolbar"
            aria-label={ariaLabel}
            className="Md3DockedToolbar-root"
            sx={[
                {
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    minHeight: 64,
                    paddingInline: '16px',
                    paddingTop: '8px',
                    paddingBottom: 'max(8px, env(safe-area-inset-bottom))',
                    gap: '12px',
                    boxSizing: 'border-box',
                    backgroundColor: bg,
                    color: fg,
                    borderTop: `1px solid ${borderColor}`,
                    ...(position === 'fixed'
                        ? {
                              position: 'fixed',
                              left: 0,
                              right: 0,
                              bottom: 0,
                              zIndex: theme.zIndex.appBar,
                          }
                        : position === 'sticky'
                          ? {
                                position: 'sticky',
                                bottom: 0,
                                zIndex: theme.zIndex.appBar,
                            }
                          : {
                                position: 'relative',
                            }),
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Box
                className="Md3DockedToolbar-actions"
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: justify,
                    flex: '1 1 auto',
                    gap: '8px',
                    minWidth: 0,
                }}
            >
                {children}
            </Box>
            {fab && (
                <Box
                    className="Md3DockedToolbar-fab"
                    sx={{ display: 'inline-flex', flexShrink: 0 }}
                >
                    {fab}
                </Box>
            )}
        </Box>
    );
}

export default Md3DockedToolbar;
