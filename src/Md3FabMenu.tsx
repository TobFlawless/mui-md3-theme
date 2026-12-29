import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Fab, { type FabProps } from '@mui/material/Fab';
import {
    alpha,
    useTheme,
    type SxProps,
    type Theme,
} from '@mui/material/styles';
import { useCallback, useEffect, useId, useState, type ReactNode } from 'react';
import {
    MD3_MOTION,
    MD3_PILL_ANIMATABLE_RADIUS,
    MD3_SHAPE,
} from './md3Tokens.js';

export interface Md3FabMenuItem {
    id: string;
    label: ReactNode;
    icon: ReactNode;
    disabled?: boolean;
    onClick: () => void;
}

export interface Md3FabMenuProps {
    /** 2 to 6 secondary actions fanned out above the main FAB when open. */
    items: Md3FabMenuItem[];
    /** Controlled open state. Omit to manage internally. */
    open?: boolean;
    /** Initial open state when uncontrolled. @default false */
    defaultOpen?: boolean;
    /** Called whenever open state changes. */
    onOpenChange?: (open: boolean) => void;
    /** Custom icon for the closed FAB (defaults to Material `+` SVG). */
    icon?: ReactNode;
    /** Custom icon when open (defaults to Material `×` SVG). */
    closeIcon?: ReactNode;
    /** Accessible label for the FAB trigger. @default 'Actions' */
    ariaLabel?: string;
    /** Accessible label when open. @default 'Close actions' */
    closeAriaLabel?: string;
    /** Main FAB color role. @default 'primary' */
    color?: FabProps['color'];
    /** Render a translucent scrim behind the open menu for click-away dismissal. @default false */
    showScrim?: boolean;
    sx?: SxProps<Theme>;
}

function PlusSvg() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path d="M11 13H5v-2h6V5h2v6h6v2h-6v6h-2v-6Z" fill="currentColor" />
        </svg>
    );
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
 * Material Design 3 Expressive FAB Menu (replaces SpeedDial).
 * The primary FAB morphs from a rounded-square action button into a circular close pill
 * while fanning out tonal pill action items with staggered M3 spatial springs.
 */
export function Md3FabMenu({
    items,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    icon,
    closeIcon,
    ariaLabel = 'Actions',
    closeAriaLabel = 'Close actions',
    color = 'primary',
    showScrim = false,
    sx,
}: Md3FabMenuProps) {
    const menuId = useId();
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const spatialDefault =
        theme.md3?.motion.spatial.default.css ?? MD3_MOTION.spatial.default.css;
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;

    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isControlled = openProp !== undefined;
    const open = isControlled ? openProp : internalOpen;

    const setOpen = useCallback(
        (next: boolean) => {
            if (!isControlled) {
                setInternalOpen(next);
            }
            onOpenChange?.(next);
        },
        [isControlled, onOpenChange],
    );

    useEffect(() => {
        if (!open) return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, setOpen]);

    const itemBg = colors?.primaryContainer ?? theme.palette.primary.light;
    const itemFg =
        colors?.onPrimaryContainer ?? theme.palette.primary.contrastText;
    const closeBg = colors?.primary ?? theme.palette.primary.main;
    const closeFg = colors?.onPrimary ?? theme.palette.primary.contrastText;
    const scrimColor = colors?.scrim ?? '#000000';

    return (
        <>
            {showScrim && open && (
                <Box
                    data-testid="md3-fab-menu-scrim"
                    aria-hidden="true"
                    onClick={() => setOpen(false)}
                    sx={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: alpha(scrimColor, 0.32),
                        zIndex: theme.zIndex.speedDial - 1,
                    }}
                />
            )}
            <Box
                className="Md3FabMenu-root"
                sx={[
                    {
                        position: 'relative',
                        display: 'inline-flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '8px',
                        zIndex: theme.zIndex.speedDial,
                    },
                    ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
                ]}
            >
                <Box
                    id={menuId}
                    role={open ? 'menu' : undefined}
                    aria-label={open ? ariaLabel : undefined}
                    aria-hidden={!open}
                    sx={{
                        position: 'absolute',
                        bottom: 'calc(100% + 12px)',
                        right: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '6px',
                        pointerEvents: open ? 'auto' : 'none',
                        visibility: open ? 'visible' : 'hidden',
                        transition: open
                            ? 'visibility 0ms linear 0ms'
                            : `visibility 0ms linear ${150 + items.length * 25}ms`,
                    }}
                >
                    {items.map((item, idx) => {
                        const openDelay = (items.length - 1 - idx) * 40;
                        const closeDelay = idx * 25;
                        return (
                            <ButtonBase
                                key={item.id}
                                role={open ? 'menuitem' : undefined}
                                tabIndex={open ? 0 : -1}
                                disabled={item.disabled}
                                onClick={() => {
                                    setOpen(false);
                                    item.onClick();
                                }}
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    height: 56,
                                    paddingInline: '20px',
                                    borderRadius: MD3_PILL_ANIMATABLE_RADIUS,
                                    backgroundColor: itemBg,
                                    color: itemFg,
                                    fontFamily: theme.typography.fontFamily,
                                    fontSize: '0.9375rem',
                                    fontWeight: 500,
                                    whiteSpace: 'nowrap',
                                    boxShadow: theme.shadows[3],
                                    transformOrigin: 'right bottom',
                                    opacity: open ? 1 : 0,
                                    transform: open
                                        ? 'translateY(0) scale(1)'
                                        : 'translateY(20px) scale(0.84)',
                                    transition: open
                                        ? `transform ${spatialDefault} ${openDelay}ms, opacity ${effectsFast} ${openDelay}ms, background-color ${effectsFast}`
                                        : `transform ${spatialFast} ${closeDelay}ms, opacity ${effectsFast} ${closeDelay}ms, background-color ${effectsFast}`,
                                    '&:hover:not(.Mui-disabled)': {
                                        backgroundImage: `linear-gradient(${alpha(itemFg, 0.08)}, ${alpha(itemFg, 0.08)})`,
                                    },
                                    '&.Mui-disabled': {
                                        opacity: open ? 0.38 : 0,
                                    },
                                    '& .Md3FabMenu-itemIcon': {
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        '& > svg': { fontSize: 22 },
                                    },
                                }}
                            >
                                <Box
                                    component="span"
                                    className="Md3FabMenu-itemIcon"
                                >
                                    {item.icon}
                                </Box>
                                <span>{item.label}</span>
                            </ButtonBase>
                        );
                    })}
                </Box>

                <Fab
                    color={color}
                    aria-label={open ? closeAriaLabel : ariaLabel}
                    aria-expanded={open}
                    aria-haspopup="menu"
                    aria-controls={open ? menuId : undefined}
                    onClick={() => setOpen(!open)}
                    sx={{
                        borderRadius: open
                            ? MD3_PILL_ANIMATABLE_RADIUS
                            : MD3_SHAPE.large,
                        transition: `border-radius ${spatialFast}, background-color ${effectsFast}, color ${effectsFast}, transform ${spatialFast}`,
                        ...(open
                            ? {
                                  backgroundColor: closeBg,
                                  color: closeFg,
                                  '&:hover': {
                                      backgroundColor: closeBg,
                                      backgroundImage: `linear-gradient(${alpha(closeFg, 0.08)}, ${alpha(closeFg, 0.08)})`,
                                  },
                              }
                            : {}),
                    }}
                >
                    <Box
                        component="span"
                        sx={{
                            display: 'inline-flex',
                            transition: `transform ${spatialFast}`,
                            transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
                        }}
                    >
                        {open
                            ? (closeIcon ?? <CloseSvg />)
                            : (icon ?? <PlusSvg />)}
                    </Box>
                </Fab>
            </Box>
        </>
    );
}

export default Md3FabMenu;
