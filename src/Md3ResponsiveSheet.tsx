import Box from '@mui/material/Box';
import Dialog, { type DialogProps } from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Stack from '@mui/material/Stack';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useId, type ReactNode } from 'react';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export type Md3ResponsiveSheetMode = 'responsive' | 'dialog' | 'sheet';

export interface Md3ResponsiveSheetProps {
    open: boolean;
    onClose: () => void;
    /** Heading text or custom node. Omit when the content provides its own heading. */
    title?: ReactNode;
    /** Optional MD3 hero icon rendered above the title. */
    icon?: ReactNode;
    children: ReactNode;
    /** Right-aligned action buttons rendered at the bottom. */
    actions?: ReactNode;
    /**
     * Hide `actions` on the mobile bottom sheet when they only make sense with a mouse
     * (e.g. a single "Close" button that swipe-down replaces on touch devices).
     * @default false
     */
    actionsOnComputerOnly?: boolean;
    /** Dialog `maxWidth` when rendered as a desktop dialog. @default 'sm' */
    maxWidth?: DialogProps['maxWidth'];
    /**
     * Override the responsive breakpoint behavior.
     * - `'responsive'` (default): MD3 Dialog on `sm+`, MD3 Bottom Sheet on `< sm`.
     * - `'dialog'`: always render as an MD3 Dialog.
     * - `'sheet'`: always render as an MD3 Bottom Sheet.
     * @default 'responsive'
     */
    mode?: Md3ResponsiveSheetMode;
    /** Show the MD3 `32×4dp` drag handle bar at the top of the bottom sheet. @default true */
    showDragHandle?: boolean;
    testId?: string;
}

/** Convenience alias for `Md3ResponsiveSheetProps`. */
export type ResponsiveSheetProps = Md3ResponsiveSheetProps;

/**
 * Material Design 3 adaptive container: renders an MD3 Dialog (`28px` corners on
 * `surfaceContainerHigh`) on desktop and an MD3 Modal Bottom Sheet (`28px` top corners
 * on `surfaceContainerLow`, `32×4dp` drag handle, swipe-down to dismiss, safe-area inset
 * padding) on narrow/phone viewports.
 *
 * Nested sheets opened from another sheet should also use `Md3ResponsiveSheet` so they
 * stack on the same modal layer.
 */
export function Md3ResponsiveSheet({
    open,
    onClose,
    title,
    icon,
    children,
    actions,
    actionsOnComputerOnly = false,
    maxWidth = 'sm',
    mode = 'responsive',
    showDragHandle = true,
    testId,
}: Md3ResponsiveSheetProps) {
    const titleId = useId();
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const isPhone = useMediaQuery(theme.breakpoints.down('sm'));
    const useSheet = mode === 'sheet' || (mode === 'responsive' && isPhone);

    const spatialDuration =
        theme.md3?.motion.spatial.default.duration ??
        MD3_MOTION.spatial.default.duration;
    const sheetSurface =
        colors?.surfaceContainerLow ?? theme.palette.background.paper;
    const dragHandleColor = alpha(
        colors?.onSurfaceVariant ?? theme.palette.text.secondary,
        0.4,
    );
    const iconColor = colors?.secondary ?? theme.palette.secondary.main;

    if (!useSheet) {
        return (
            <Dialog
                open={open}
                onClose={onClose}
                fullWidth
                maxWidth={maxWidth}
                data-testid={testId}
                aria-labelledby={title ? titleId : undefined}
            >
                {icon && (
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            pt: 3,
                            color: iconColor,
                            '& > svg': { fontSize: 24 },
                        }}
                    >
                        {icon}
                    </Box>
                )}
                {title && (
                    <DialogTitle
                        id={titleId}
                        sx={icon ? { textAlign: 'center', pt: 2 } : undefined}
                    >
                        {title}
                    </DialogTitle>
                )}
                <DialogContent>{children}</DialogContent>
                {actions && <DialogActions>{actions}</DialogActions>}
            </Dialog>
        );
    }

    return (
        <SwipeableDrawer
            anchor="bottom"
            open={open}
            onClose={onClose}
            // Opened programmatically only, never via edge swipe
            onOpen={() => undefined}
            disableSwipeToOpen
            disableDiscovery
            transitionDuration={spatialDuration}
            ModalProps={{ keepMounted: false }}
            data-testid={testId}
            slotProps={{
                paper: {
                    role: 'dialog',
                    'aria-modal': true,
                    'aria-labelledby': title ? titleId : undefined,
                    sx: {
                        maxHeight: '90dvh',
                        backgroundColor: sheetSurface,
                        backgroundImage: 'none',
                        borderTopLeftRadius: MD3_SHAPE.extraLarge,
                        borderTopRightRadius: MD3_SHAPE.extraLarge,
                        borderTop: `1px solid ${colors?.outlineVariant ?? theme.palette.divider}`,
                        paddingBottom: 'env(safe-area-inset-bottom)',
                    },
                },
            }}
        >
            {showDragHandle && (
                <Box
                    className="Md3ResponsiveSheet-dragHandle"
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        py: '18px',
                        flexShrink: 0,
                    }}
                    aria-hidden="true"
                >
                    <Box
                        sx={{
                            width: 32,
                            height: 4,
                            borderRadius: MD3_SHAPE.full,
                            backgroundColor: dragHandleColor,
                        }}
                    />
                </Box>
            )}
            {icon && (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        pt: showDragHandle ? 0 : 2.5,
                        pb: 1,
                        color: iconColor,
                        '& > svg': { fontSize: 24 },
                    }}
                >
                    {icon}
                </Box>
            )}
            {title && (
                <Box
                    id={titleId}
                    sx={{
                        px: 3,
                        pt: showDragHandle || icon ? 0.5 : 2.5,
                        pb: 1.5,
                        textAlign: icon ? 'center' : 'left',
                    }}
                >
                    {typeof title === 'string' ? (
                        <Typography
                            variant="h6"
                            component="h2"
                            sx={{ fontWeight: 600 }}
                        >
                            {title}
                        </Typography>
                    ) : (
                        title
                    )}
                </Box>
            )}
            <Box
                sx={{
                    px: 3,
                    pb: actions && !actionsOnComputerOnly ? 1.5 : 3,
                    overflowY: 'auto',
                    flexGrow: 1,
                }}
            >
                {children}
            </Box>
            {actions && !actionsOnComputerOnly && (
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        justifyContent: 'flex-end',
                        px: 3,
                        pt: 1.5,
                        pb: 2.5,
                        flexShrink: 0,
                    }}
                >
                    {actions}
                </Stack>
            )}
        </SwipeableDrawer>
    );
}

/** Convenience alias for `Md3ResponsiveSheet`. */
export const ResponsiveSheet = Md3ResponsiveSheet;

export default Md3ResponsiveSheet;
