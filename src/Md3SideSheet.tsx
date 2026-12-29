import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { useId, type ReactNode } from 'react';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export type Md3SideSheetVariant = 'standard' | 'modal';
export type Md3SideSheetAnchor = 'right' | 'left';

export interface Md3SideSheetProps {
    open: boolean;
    onClose?: () => void;
    /** Sheet headline text or node. */
    title?: ReactNode;
    /** Optional back-navigation action rendered to the left of the title. */
    backAction?: ReactNode;
    /**
     * `'standard'` sits inline alongside main content (`surfaceContainerLow` + outline divider).
     * `'modal'` overlays content with an MD3 scrim and `16dp` leading corners.
     * @default 'modal'
     */
    variant?: Md3SideSheetVariant;
    /** Edge to dock the side sheet on. @default 'right' */
    anchor?: Md3SideSheetAnchor;
    /** Sheet width in px (M3 spec: 256–400dp). @default 360 */
    width?: number;
    /** Optional footer actions pinned below a divider. */
    actions?: ReactNode;
    /** Accessible label for the close button. @default 'Close side sheet' */
    closeAriaLabel?: string;
    sx?: SxProps<Theme>;
    children: ReactNode;
}

function CloseSvg() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5l5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19Z"
                fill="currentColor"
            />
        </svg>
    );
}

/**
 * Material Design 3 Side Sheet (`standard` inline panel or `modal` overlay drawer)
 * with MD3 header, optional back action, scrollable content body, and sticky footer actions.
 */
export function Md3SideSheet({
    open,
    onClose,
    title,
    backAction,
    variant = 'modal',
    anchor = 'right',
    width = 360,
    actions,
    closeAriaLabel = 'Close side sheet',
    sx,
    children,
}: Md3SideSheetProps) {
    const titleId = useId();
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const spatialDuration =
        theme.md3?.motion.spatial.default.duration ??
        MD3_MOTION.spatial.default.duration;
    const outlineVariant = colors?.outlineVariant ?? theme.palette.divider;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;

    const content = (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                width: '100%',
            }}
        >
            {(title || backAction || onClose) && (
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 3,
                        pt: 2.5,
                        pb: 2,
                        flexShrink: 0,
                    }}
                >
                    {backAction}
                    {title && (
                        <Box id={titleId} sx={{ flex: 1, minWidth: 0 }}>
                            {typeof title === 'string' ? (
                                <Typography
                                    variant="h6"
                                    component="h2"
                                    sx={{ fontWeight: 600 }}
                                    noWrap
                                >
                                    {title}
                                </Typography>
                            ) : (
                                title
                            )}
                        </Box>
                    )}
                    {onClose && (
                        <IconButton
                            aria-label={closeAriaLabel}
                            onClick={onClose}
                            sx={{
                                ml: 'auto',
                                color: onSurfaceVariant,
                            }}
                        >
                            <CloseSvg />
                        </IconButton>
                    )}
                </Box>
            )}

            <Box
                sx={{
                    flex: '1 1 auto',
                    overflowY: 'auto',
                    px: 3,
                    pb: actions ? 2 : 3,
                }}
            >
                {children}
            </Box>

            {actions && (
                <Box sx={{ flexShrink: 0 }}>
                    <Divider sx={{ borderColor: outlineVariant }} />
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            justifyContent: 'flex-end',
                            px: 3,
                            py: 2,
                        }}
                    >
                        {actions}
                    </Stack>
                </Box>
            )}
        </Box>
    );

    if (variant === 'standard') {
        if (!open) {
            return null;
        }
        return (
            <Box
                component="aside"
                aria-labelledby={title ? titleId : undefined}
                className="Md3SideSheet-standard"
                sx={[
                    {
                        width,
                        maxWidth: '100%',
                        flexShrink: 0,
                        backgroundColor:
                            colors?.surfaceContainerLow ??
                            theme.palette.background.paper,
                        color: colors?.onSurface ?? theme.palette.text.primary,
                        borderLeft:
                            anchor === 'right'
                                ? `1px solid ${outlineVariant}`
                                : 'none',
                        borderRight:
                            anchor === 'left'
                                ? `1px solid ${outlineVariant}`
                                : 'none',
                        display: 'flex',
                        flexDirection: 'column',
                    },
                    ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
                ]}
            >
                {content}
            </Box>
        );
    }

    return (
        <Drawer
            anchor={anchor}
            open={open}
            onClose={onClose}
            transitionDuration={spatialDuration}
            slotProps={{
                paper: {
                    role: 'dialog',
                    'aria-modal': true,
                    'aria-labelledby': title ? titleId : undefined,
                    sx: [
                        {
                            width,
                            maxWidth: 'calc(100vw - 48px)',
                            backgroundColor:
                                colors?.surfaceContainer ??
                                theme.palette.background.paper,
                            backgroundImage: 'none',
                            borderTopLeftRadius:
                                anchor === 'right' ? MD3_SHAPE.large : 0,
                            borderBottomLeftRadius:
                                anchor === 'right' ? MD3_SHAPE.large : 0,
                            borderTopRightRadius:
                                anchor === 'left' ? MD3_SHAPE.large : 0,
                            borderBottomRightRadius:
                                anchor === 'left' ? MD3_SHAPE.large : 0,
                        },
                        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
                    ],
                },
            }}
        >
            {content}
        </Drawer>
    );
}

export default Md3SideSheet;
