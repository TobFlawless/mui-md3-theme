import Box from '@mui/material/Box';
import ButtonBase, { type ButtonBaseProps } from '@mui/material/ButtonBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import {
    alpha,
    useTheme,
    type SxProps,
    type Theme,
} from '@mui/material/styles';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ElementType,
    type MouseEvent,
    type ReactNode,
    type SyntheticEvent,
} from 'react';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export type Md3NavigationRailVariant = 'standard' | 'modal';
export type Md3NavigationRailAlignment = 'top' | 'center' | 'bottom';
export type Md3NavigationRailLabelVisibility = 'always' | 'selected' | 'none';
export type Md3NavigationRailModalPosition = 'fixed' | 'absolute';

export interface Md3NavigationRailContextValue {
    /** Currently active destination value (when managed via `value` / `onChange`). */
    value?: string;
    /** Internal selection handler invoked by `Md3NavigationRailItem`. */
    onSelect: (event: SyntheticEvent, itemValue: string) => void;
    /** Whether the navigation rail is currently expanded. */
    expanded: boolean;
    /** Programmatically set the expanded state. */
    setExpanded: (expanded: boolean) => void;
    /** Toggle between collapsed and expanded states. */
    toggleExpanded: () => void;
    /** Standard inline or modal overlay expansion behavior. */
    variant: Md3NavigationRailVariant;
    /** Label visibility mode while collapsed. */
    labelVisibility: Md3NavigationRailLabelVisibility;
    /** Collapsed rail width in px (used to keep icons locked at a constant x-center while morphing). */
    collapsedWidth: number;
}

const Md3NavigationRailContext =
    createContext<Md3NavigationRailContextValue | null>(null);

/**
 * Access the surrounding `Md3NavigationRail` state (e.g. from custom `header`,
 * `fab`, or `footer` content).
 */
export function useMd3NavigationRail(): Md3NavigationRailContextValue {
    const ctx = useContext(Md3NavigationRailContext);
    if (!ctx) {
        throw new Error(
            'useMd3NavigationRail must be used within an <Md3NavigationRail>.',
        );
    }
    return ctx;
}

export interface Md3NavigationRailProps {
    /** Currently selected destination value. Matches `Md3NavigationRailItem`'s `value`. */
    value?: string;
    /** Called when an item with a `value` is activated. */
    onChange?: (event: SyntheticEvent, value: string) => void;
    /** Controlled expanded state. Omit to manage expansion internally. */
    expanded?: boolean;
    /** Initial expanded state when uncontrolled. @default false */
    defaultExpanded?: boolean;
    /** Called when the rail toggles between collapsed and expanded states. */
    onExpandedChange?: (expanded: boolean) => void;
    /**
     * `'standard'` resizes inline alongside main content.
     * `'modal'` keeps the collapsed footprint inline and expands as an elevated overlay with a scrim.
     * @default 'standard'
     */
    variant?: Md3NavigationRailVariant;
    /**
     * CSS positioning for the modal overlay and scrim when `variant="modal"`.
     * Use `'absolute'` when scoping inside a `position: relative` container.
     * @default 'fixed'
     */
    modalPosition?: Md3NavigationRailModalPosition;
    /**
     * Whether selecting a destination collapses the rail.
     * Defaults to `true` for `variant="modal"` and `false` for `variant="standard"`.
     */
    closeOnSelect?: boolean;
    /** Show the built-in M3 menu / collapse toggle button at the top of the rail. @default false */
    showMenuButton?: boolean;
    /** Accessible label for the built-in menu toggle button. */
    menuButtonLabel?: string;
    /** Optional custom header rendered above the FAB and destination items. */
    header?: ReactNode | ((state: { expanded: boolean }) => ReactNode);
    /**
     * Optional FAB slot rendered below the menu toggle / header.
     * Accepts a `ReactNode` or a render function receiving `{ expanded }` so you can
     * swap between a standard icon `<Fab>` and `<Fab variant="extended">`.
     */
    fab?: ReactNode | ((state: { expanded: boolean }) => ReactNode);
    /** Optional footer slot pinned to the bottom of the rail. */
    footer?: ReactNode | ((state: { expanded: boolean }) => ReactNode);
    /** Vertical alignment of destination items while collapsed. @default 'top' */
    alignment?: Md3NavigationRailAlignment;
    /** Label visibility in the collapsed state. @default 'always' */
    labelVisibility?: Md3NavigationRailLabelVisibility;
    /** Rail width in px when collapsed (M3 Expressive spec: 96dp). @default 96 */
    collapsedWidth?: number;
    /** Rail width in px when expanded (M3 Expressive spec: 220-360dp). @default 240 */
    expandedWidth?: number;
    /** Accessible landmark label for the `<nav>` element. @default 'Navigation' */
    'aria-label'?: string;
    className?: string;
    sx?: SxProps<Theme>;
    children?: ReactNode;
}

function MenuIconSvg() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M3 18v-2h18v2H3Zm0-5v-2h18v2H3Zm0-5V6h18v2H3Z"
                fill="currentColor"
            />
        </svg>
    );
}

function MenuOpenIconSvg() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M3 18v-2h13v2H3Zm16.6-1-5-5 5-5L21 8.4 17.4 12 21 15.6 19.6 17ZM3 13v-2h10v2H3Zm0-5V6h13v2H3Z"
                fill="currentColor"
            />
        </svg>
    );
}

function resolveSlot(
    slot: ReactNode | ((state: { expanded: boolean }) => ReactNode) | undefined,
    expanded: boolean,
): ReactNode {
    return typeof slot === 'function' ? slot({ expanded }) : slot;
}

/**
 * Material Design 3 Expressive Navigation Rail supporting both collapsed (96dp)
 * and expanded (220–360dp) states, optional standard or modal overlay expansion,
 * top menu toggle, FAB slot, section headers, and badges.
 *
 * Keeps item pills, icons, section headers, and modal overlay mounted across
 * expand ↔ collapse transitions so all M3 Expressive spatial morphs run smoothly
 * in both directions without jumping or remounting.
 */
export function Md3NavigationRail({
    value,
    onChange,
    expanded: expandedProp,
    defaultExpanded = false,
    onExpandedChange,
    variant = 'standard',
    modalPosition = 'fixed',
    closeOnSelect,
    showMenuButton = false,
    menuButtonLabel,
    header,
    fab,
    footer,
    alignment = 'top',
    labelVisibility = 'always',
    collapsedWidth = 96,
    expandedWidth = 240,
    'aria-label': ariaLabel = 'Navigation',
    className,
    sx,
    children,
}: Md3NavigationRailProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const spatial =
        theme.md3?.motion.spatial.default.css ?? MD3_MOTION.spatial.default.css;
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;
    const effects =
        theme.md3?.motion.effects.default.css ?? MD3_MOTION.effects.default.css;

    const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
    const isControlled = expandedProp !== undefined;
    const expanded = isControlled ? expandedProp : internalExpanded;

    const shouldCloseOnSelect = closeOnSelect ?? variant === 'modal';

    const setExpanded = useCallback(
        (next: boolean) => {
            if (!isControlled) {
                setInternalExpanded(next);
            }
            onExpandedChange?.(next);
        },
        [isControlled, onExpandedChange],
    );

    const toggleExpanded = useCallback(() => {
        setExpanded(!expanded);
    }, [expanded, setExpanded]);

    const onSelect = useCallback(
        (event: SyntheticEvent, itemValue: string) => {
            onChange?.(event, itemValue);
            if (shouldCloseOnSelect && expanded) {
                setExpanded(false);
            }
        },
        [onChange, shouldCloseOnSelect, expanded, setExpanded],
    );

    useEffect(() => {
        if (variant !== 'modal' || !expanded) {
            return;
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setExpanded(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [variant, expanded, setExpanded]);

    const ctxValue = useMemo<Md3NavigationRailContextValue>(
        () => ({
            value,
            onSelect,
            expanded,
            setExpanded,
            toggleExpanded,
            variant,
            labelVisibility,
            collapsedWidth,
        }),
        [
            value,
            onSelect,
            expanded,
            setExpanded,
            toggleExpanded,
            variant,
            labelVisibility,
            collapsedWidth,
        ],
    );

    const surfaceBg =
        variant === 'modal' && expanded
            ? (colors?.surfaceContainer ?? theme.palette.background.paper)
            : (colors?.surfaceContainerLow ?? theme.palette.background.paper);
    const borderColor = colors?.outlineVariant ?? theme.palette.divider;
    const scrimColor = colors?.scrim ?? '#000000';
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;

    const resolvedMenuLabel =
        menuButtonLabel ??
        (expanded ? 'Collapse navigation' : 'Expand navigation');

    const justifyItems =
        expanded || alignment === 'top'
            ? 'flex-start'
            : alignment === 'center'
              ? 'center'
              : 'flex-end';

    const isModal = variant === 'modal';
    const isModalOverlay = isModal && expanded;
    const resolvedHeader = resolveSlot(header, expanded);
    const resolvedFab = resolveSlot(fab, expanded);
    const resolvedFooter = resolveSlot(footer, expanded);

    // Keep the menu button & FAB locked at the exact horizontal center of the collapsed rail
    // so they never jump sideways while expanding or collapsing.
    const menuOffset = Math.max(8, Math.round((collapsedWidth - 48) / 2));
    const fabOffset = Math.max(8, Math.round((collapsedWidth - 56) / 2));

    const navElement = (
        <Box
            component="nav"
            aria-label={ariaLabel}
            className={
                className
                    ? `Md3NavigationRail-root ${className}`
                    : 'Md3NavigationRail-root'
            }
            data-expanded={expanded ? 'true' : 'false'}
            data-variant={variant}
            sx={[
                {
                    display: 'flex',
                    flexDirection: 'column',
                    alignSelf: 'stretch',
                    width: expanded ? expandedWidth : collapsedWidth,
                    flexShrink: 0,
                    boxSizing: 'border-box',
                    backgroundColor: surfaceBg,
                    color: colors?.onSurface ?? theme.palette.text.primary,
                    borderRight: `1px solid ${isModalOverlay ? 'transparent' : borderColor}`,
                    borderTopRightRadius: isModalOverlay ? MD3_SHAPE.large : 0,
                    borderBottomRightRadius: isModalOverlay
                        ? MD3_SHAPE.large
                        : 0,
                    boxShadow: isModalOverlay ? theme.shadows[3] : 'none',
                    paddingTop: '12px',
                    paddingBottom: '12px',
                    overflowX: 'hidden',
                    overflowY: 'auto',
                    scrollbarWidth: 'thin',
                    transition: `width ${spatial}, background-color ${effects}, border-color ${effects}, box-shadow ${effects}, border-radius ${spatial}`,
                    ...(isModal
                        ? {
                              position: modalPosition,
                              top: 0,
                              bottom: 0,
                              left: 0,
                              zIndex:
                                  modalPosition === 'fixed'
                                      ? theme.zIndex.drawer
                                      : 10,
                          }
                        : {
                              position: 'relative',
                          }),
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            {(showMenuButton || resolvedHeader) && (
                <Box
                    className="Md3NavigationRail-header"
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: 1,
                        paddingLeft: `${menuOffset}px`,
                        paddingRight: '12px',
                        marginBottom: resolvedFab ? '12px' : '16px',
                        flexShrink: 0,
                    }}
                >
                    {showMenuButton && (
                        <Tooltip
                            title={resolvedMenuLabel}
                            placement="right"
                            disableInteractive
                        >
                            <IconButton
                                aria-label={resolvedMenuLabel}
                                aria-expanded={expanded}
                                onClick={toggleExpanded}
                                sx={{
                                    width: 48,
                                    height: 48,
                                    color: onSurfaceVariant,
                                }}
                            >
                                <Box
                                    component="span"
                                    sx={{
                                        position: 'relative',
                                        display: 'inline-flex',
                                        width: 24,
                                        height: 24,
                                    }}
                                >
                                    <Box
                                        component="span"
                                        sx={{
                                            position: 'absolute',
                                            inset: 0,
                                            display: 'inline-flex',
                                            opacity: expanded ? 0 : 1,
                                            transform: expanded
                                                ? 'rotate(90deg) scale(0.75)'
                                                : 'rotate(0deg) scale(1)',
                                            transition: `opacity ${effects}, transform ${spatialFast}`,
                                        }}
                                    >
                                        <MenuIconSvg />
                                    </Box>
                                    <Box
                                        component="span"
                                        sx={{
                                            position: 'absolute',
                                            inset: 0,
                                            display: 'inline-flex',
                                            opacity: expanded ? 1 : 0,
                                            transform: expanded
                                                ? 'rotate(0deg) scale(1)'
                                                : 'rotate(-90deg) scale(0.75)',
                                            transition: `opacity ${effects}, transform ${spatialFast}`,
                                        }}
                                    >
                                        <MenuOpenIconSvg />
                                    </Box>
                                </Box>
                            </IconButton>
                        </Tooltip>
                    )}
                    {resolvedHeader}
                </Box>
            )}

            {resolvedFab && (
                <Box
                    className="Md3NavigationRail-fab"
                    sx={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        paddingLeft: `${fabOffset}px`,
                        paddingRight: '16px',
                        marginBottom: '20px',
                        flexShrink: 0,
                    }}
                >
                    {resolvedFab}
                </Box>
            )}

            <Box
                className="Md3NavigationRail-items"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: '1 1 auto',
                    justifyContent: justifyItems,
                    gap: '4px',
                }}
            >
                {children}
            </Box>

            {resolvedFooter && (
                <Box
                    className="Md3NavigationRail-footer"
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'stretch',
                        paddingTop: '12px',
                        marginTop: 'auto',
                        flexShrink: 0,
                    }}
                >
                    {resolvedFooter}
                </Box>
            )}
        </Box>
    );

    if (isModal) {
        return (
            <Md3NavigationRailContext.Provider value={ctxValue}>
                <Box
                    className="Md3NavigationRail-modalAnchor"
                    sx={{
                        display: 'flex',
                        alignSelf: 'stretch',
                        width: collapsedWidth,
                        flexShrink: 0,
                        position:
                            modalPosition === 'fixed' ? 'relative' : 'static',
                    }}
                >
                    <Box
                        className="Md3NavigationRail-scrim"
                        data-testid={
                            expanded ? 'md3-nav-rail-scrim' : undefined
                        }
                        aria-hidden="true"
                        onClick={() => setExpanded(false)}
                        sx={{
                            position: modalPosition,
                            inset: 0,
                            backgroundColor: alpha(scrimColor, 0.32),
                            opacity: expanded ? 1 : 0,
                            pointerEvents: expanded ? 'auto' : 'none',
                            zIndex:
                                modalPosition === 'fixed'
                                    ? theme.zIndex.drawer - 1
                                    : 9,
                            transition: `opacity ${effects}`,
                        }}
                    />
                    {navElement}
                </Box>
            </Md3NavigationRailContext.Provider>
        );
    }

    return (
        <Md3NavigationRailContext.Provider value={ctxValue}>
            {navElement}
        </Md3NavigationRailContext.Provider>
    );
}

export interface Md3NavigationRailSectionProps {
    /** Section header text shown when the rail is expanded. */
    title?: ReactNode;
    /**
     * Show a subtle divider above the section.
     * Defaults to `true` when `title` is provided or when explicitly set.
     */
    divider?: boolean;
    sx?: SxProps<Theme>;
    children?: ReactNode;
}

/**
 * Groups secondary destinations inside an `Md3NavigationRail`.
 * Smoothly expands/collapses its section header with a spatial grid transition
 * and morphs its divider cleanly between full-width and centered compact width.
 */
export function Md3NavigationRailSection({
    title,
    divider,
    sx,
    children,
}: Md3NavigationRailSectionProps) {
    const theme = useTheme();
    const { expanded, collapsedWidth } = useMd3NavigationRail();
    const colors = theme.md3?.colors;
    const spatial =
        theme.md3?.motion.spatial.default.css ?? MD3_MOTION.spatial.default.css;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;
    const showDivider = divider ?? Boolean(title);
    const collapsedDividerLeft = Math.max(
        8,
        Math.round((collapsedWidth - 32) / 2),
    );

    return (
        <Box
            role="group"
            aria-label={typeof title === 'string' ? title : undefined}
            className="Md3NavigationRail-section"
            sx={[
                {
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            {showDivider && (
                <Divider
                    sx={{
                        borderColor:
                            colors?.outlineVariant ?? theme.palette.divider,
                        marginBlock: '8px',
                        marginLeft: expanded
                            ? '16px'
                            : `${collapsedDividerLeft}px`,
                        width: expanded ? 'calc(100% - 32px)' : '32px',
                        transition: `width ${spatial}, margin-left ${spatial}`,
                    }}
                />
            )}
            {title && (
                <Box
                    aria-hidden={!expanded}
                    className="Md3NavigationRail-sectionTitle"
                    sx={{
                        display: 'grid',
                        gridTemplateRows: expanded ? '1fr' : '0fr',
                        opacity: expanded ? 1 : 0,
                        visibility: expanded ? 'visible' : 'hidden',
                        transition: expanded
                            ? `grid-template-rows ${spatial}, opacity ${effectsFast} 60ms, visibility 0ms linear 0ms`
                            : `grid-template-rows ${spatial}, opacity ${effectsFast}, visibility 0ms linear 180ms`,
                    }}
                >
                    <Box
                        sx={{
                            overflow: 'hidden',
                            paddingLeft: '28px',
                            paddingRight: '16px',
                            paddingTop: expanded ? '6px' : 0,
                            paddingBottom: expanded ? '6px' : 0,
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            lineHeight: 1.33,
                            letterSpacing: '0.03em',
                            color:
                                colors?.onSurfaceVariant ??
                                theme.palette.text.secondary,
                            whiteSpace: 'nowrap',
                            textOverflow: 'ellipsis',
                            transition: `padding ${spatial}`,
                        }}
                    >
                        {title}
                    </Box>
                </Box>
            )}
            {children}
        </Box>
    );
}

export interface Md3NavigationRailItemProps extends Omit<
    ButtonBaseProps,
    'children'
> {
    /** Destination value matched against `Md3NavigationRail`'s `value`. */
    value?: string;
    /** Explicit selection override (e.g. for router links). */
    selected?: boolean;
    /** Icon displayed when unselected (and when selected if `selectedIcon` is omitted). */
    icon: ReactNode;
    /** Optional active/filled icon variant displayed when selected. */
    selectedIcon?: ReactNode;
    /** Destination label text. */
    label: ReactNode;
    /**
     * Optional MD3 badge:
     * - `true`: small 6px dot badge
     * - `number` (> 0): numeric pill badge (capped at `999+`)
     * - `string` / `ReactNode`: custom pill badge
     */
    badge?: ReactNode | number | boolean;
    /** Tooltip shown when the collapsed label is hidden (defaults to string `label`). */
    tooltip?: string;
    /** Render as a link or custom component (e.g. React Router `Link`). */
    component?: ElementType;
    href?: string;
}

function resolveBadge(
    badge: Md3NavigationRailItemProps['badge'],
): { kind: 'none' } | { kind: 'dot' } | { kind: 'label'; content: ReactNode } {
    if (
        badge === undefined ||
        badge === null ||
        badge === false ||
        badge === ''
    ) {
        return { kind: 'none' };
    }
    if (badge === true) {
        return { kind: 'dot' };
    }
    if (typeof badge === 'number') {
        if (badge <= 0) {
            return { kind: 'none' };
        }
        return {
            kind: 'label',
            content: badge > 999 ? '999+' : String(badge),
        };
    }
    return { kind: 'label', content: badge };
}

/**
 * Individual destination item inside an `Md3NavigationRail`.
 * Uses a single persistent pill & icon DOM tree so expanding and collapsing
 * smoothly morphs the 56×32dp vertical pill ↔ full-width 56dp horizontal pill
 * around a stationary icon with zero layout jump or remounting.
 */
export function Md3NavigationRailItem({
    value,
    selected: selectedProp,
    icon,
    selectedIcon,
    label,
    badge,
    tooltip,
    disabled = false,
    onClick,
    component,
    href,
    className,
    sx,
    'aria-label': ariaLabel,
    ...rest
}: Md3NavigationRailItemProps) {
    const theme = useTheme();
    const ctx = useMd3NavigationRail();
    const colors = theme.md3?.colors;
    const spatial =
        theme.md3?.motion.spatial.default.css ?? MD3_MOTION.spatial.default.css;
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;

    const isSelected =
        selectedProp ?? (value !== undefined && ctx.value === value);
    const { expanded, labelVisibility, collapsedWidth } = ctx;

    const showCollapsedLabel =
        labelVisibility === 'always' ||
        (labelVisibility === 'selected' && isSelected);
    const isLabelVisible = expanded || showCollapsedLabel;

    const resolvedAriaLabel =
        ariaLabel ??
        (!isLabelVisible && typeof label === 'string' ? label : undefined);
    const resolvedTooltip = tooltip ?? (typeof label === 'string' ? label : '');

    const parsedBadge = resolveBadge(badge);
    const activeIcon = isSelected && selectedIcon ? selectedIcon : icon;

    const onSurface = colors?.onSurface ?? theme.palette.text.primary;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const secondary = colors?.secondary ?? theme.palette.secondary.main;
    const secondaryContainer =
        colors?.secondaryContainer ?? theme.palette.secondary.light;
    const onSecondaryContainer =
        colors?.onSecondaryContainer ?? theme.palette.secondary.contrastText;
    const errorColor = colors?.error ?? theme.palette.error.main;
    const onErrorColor = colors?.onError ?? theme.palette.error.contrastText;

    // Geometry: keep the 24x24 icon horizontally locked at `collapsedCenter` in BOTH states!
    // Collapsed: pill left = collapsedCenter - 28 (20px), pill paddingLeft = 16px -> icon left = collapsedCenter - 12 (36px)
    // Expanded:  pill left = 12px, pill paddingLeft = collapsedCenter - 24 (24px) -> icon left = collapsedCenter - 12 (36px)
    const collapsedCenter = Math.round(collapsedWidth / 2);
    const collapsedPillLeft = Math.max(8, collapsedCenter - 28);
    const expandedPillLeft = 12;
    const expandedPillPaddingLeft = Math.max(
        16,
        collapsedCenter - expandedPillLeft - 12,
    );

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        onClick?.(event as MouseEvent<HTMLButtonElement>);
        if (!event.defaultPrevented && value !== undefined) {
            ctx.onSelect(event, value);
        }
    };

    const renderBadge = (placement: 'icon' | 'trailing') => {
        if (parsedBadge.kind === 'none') {
            return null;
        }
        const isTrailing = placement === 'trailing';
        const visible = isTrailing ? expanded : !expanded;

        if (parsedBadge.kind === 'dot') {
            return (
                <Box
                    component="span"
                    className="Md3NavigationRailItem-badge Md3NavigationRailItem-badgeDot"
                    data-testid={visible ? 'md3-nav-rail-badge' : undefined}
                    aria-hidden={!visible}
                    sx={{
                        display: 'inline-block',
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: errorColor,
                        flexShrink: 0,
                        pointerEvents: 'none',
                        opacity: visible ? 1 : 0,
                        transform: visible ? 'scale(1)' : 'scale(0.5)',
                        transition: `opacity ${effectsFast}, transform ${spatialFast}`,
                        ...(isTrailing
                            ? { marginLeft: 'auto' }
                            : {
                                  position: 'absolute',
                                  top: 0,
                                  right: -2,
                                  zIndex: 2,
                              }),
                    }}
                />
            );
        }

        return (
            <Box
                component="span"
                className="Md3NavigationRailItem-badge Md3NavigationRailItem-badgeLabel"
                data-testid={visible ? 'md3-nav-rail-badge' : undefined}
                aria-hidden={!visible}
                sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 16,
                    height: 16,
                    paddingInline: '4px',
                    borderRadius: MD3_SHAPE.full,
                    backgroundColor: errorColor,
                    color: onErrorColor,
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    boxSizing: 'border-box',
                    flexShrink: 0,
                    pointerEvents: 'none',
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'scale(1)' : 'scale(0.65)',
                    transition: `opacity ${effectsFast}, transform ${spatialFast}`,
                    ...(isTrailing
                        ? { marginLeft: 'auto' }
                        : {
                              position: 'absolute',
                              top: -4,
                              left: 12,
                              zIndex: 2,
                          }),
                }}
            >
                {parsedBadge.content}
            </Box>
        );
    };

    const itemClasses = [
        'Md3NavigationRailItem-root',
        isSelected ? 'Mui-selected' : '',
        expanded ? 'Md3NavigationRailItem-expanded' : '',
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');

    const resolvedComponent = component ?? (href ? 'a' : 'button');

    const button = (
        <ButtonBase
            component={resolvedComponent}
            href={href}
            disabled={disabled}
            aria-current={isSelected ? 'page' : undefined}
            aria-label={resolvedAriaLabel}
            onClick={handleClick}
            className={itemClasses}
            sx={[
                {
                    position: 'relative',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    width: '100%',
                    minHeight: expanded ? 56 : 64,
                    padding: 0,
                    borderRadius: 0,
                    textDecoration: 'none',
                    fontFamily: theme.typography.fontFamily,
                    color: onSurfaceVariant,
                    transition: `min-height ${spatial}`,
                    '&:hover:not(.Mui-disabled) .Md3NavigationRailItem-indicator':
                        {
                            backgroundColor: isSelected
                                ? secondaryContainer
                                : alpha(onSurface, 0.08),
                            ...(isSelected
                                ? {
                                      backgroundImage: `linear-gradient(${alpha(onSecondaryContainer, 0.08)}, ${alpha(onSecondaryContainer, 0.08)})`,
                                  }
                                : {}),
                        },
                    '&.Mui-focusVisible .Md3NavigationRailItem-indicator': {
                        outline: `2px solid ${secondary}`,
                        outlineOffset: 2,
                    },
                    '&.Mui-disabled': {
                        opacity: 0.38,
                    },
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
            {...rest}
        >
            {/* Persistent morphing pill: 56x32dp collapsed <-> full-width 56dp expanded */}
            <Box
                component="span"
                className="Md3NavigationRailItem-indicator"
                sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    boxSizing: 'border-box',
                    marginTop: expanded ? '0px' : '6px',
                    marginLeft: expanded
                        ? `${expandedPillLeft}px`
                        : `${collapsedPillLeft}px`,
                    width: expanded
                        ? `calc(100% - ${expandedPillLeft * 2}px)`
                        : '56px',
                    height: expanded ? '56px' : '32px',
                    paddingLeft: expanded
                        ? `${expandedPillPaddingLeft}px`
                        : '16px',
                    paddingRight: expanded ? '16px' : '16px',
                    gap: expanded ? '12px' : '0px',
                    borderRadius: MD3_SHAPE.full,
                    color: isSelected ? onSecondaryContainer : onSurfaceVariant,
                    transition: `margin ${spatial}, width ${spatial}, height ${spatial}, padding ${spatial}, gap ${spatial}, background-color ${effectsFast}, color ${effectsFast}`,
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        borderRadius: MD3_SHAPE.full,
                        backgroundColor: secondaryContainer,
                        opacity: isSelected ? 1 : 0,
                        transform: isSelected ? 'scaleX(1)' : 'scaleX(0.45)',
                        transition: `transform ${spatialFast}, opacity ${effectsFast}`,
                    },
                }}
            >
                <Box
                    component="span"
                    className="Md3NavigationRailItem-icon"
                    sx={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 24,
                        height: 24,
                        flexShrink: 0,
                        '& > svg': { fontSize: 24 },
                    }}
                >
                    {activeIcon}
                    {renderBadge('icon')}
                </Box>

                {/* Expanded horizontal label — stays mounted so it fades/glides out smoothly on collapse */}
                <Box
                    component="span"
                    className="Md3NavigationRailItem-expandedLabel"
                    aria-hidden={!expanded}
                    sx={{
                        position: 'relative',
                        zIndex: 1,
                        flex: expanded ? '1 1 auto' : '0 1 0px',
                        minWidth: 0,
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        lineHeight: 1.43,
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        opacity: expanded ? 1 : 0,
                        visibility: expanded ? 'visible' : 'hidden',
                        transform: expanded
                            ? 'translateX(0)'
                            : 'translateX(-8px)',
                        pointerEvents: 'none',
                        transition: expanded
                            ? `opacity ${effectsFast} 70ms, transform ${spatialFast} 40ms, visibility 0ms linear 0ms`
                            : `opacity 100ms ease, transform 120ms ease, visibility 0ms linear 120ms`,
                    }}
                >
                    {label}
                </Box>

                {renderBadge('trailing')}
            </Box>

            {/* Collapsed vertical label — locked to collapsedWidth so it never jumps across 240px */}
            <Box
                component="span"
                className="Md3NavigationRailItem-collapsedLabelWrap"
                aria-hidden={expanded || !showCollapsedLabel}
                sx={{
                    display: 'grid',
                    gridTemplateRows:
                        !expanded && showCollapsedLabel ? '1fr' : '0fr',
                    width: `${collapsedWidth}px`,
                    marginTop: !expanded && showCollapsedLabel ? '4px' : '0px',
                    opacity: !expanded && showCollapsedLabel ? 1 : 0,
                    transition: expanded
                        ? `grid-template-rows ${spatial}, margin-top ${spatial}, opacity 100ms ease`
                        : `grid-template-rows ${spatial}, margin-top ${spatial}, opacity ${effectsFast} 80ms`,
                }}
            >
                <Box
                    component="span"
                    className="Md3NavigationRailItem-label"
                    sx={{
                        overflow: 'hidden',
                        display: 'block',
                        width: '100%',
                        paddingInline: '6px',
                        boxSizing: 'border-box',
                        textAlign: 'center',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        lineHeight: 1.33,
                        letterSpacing: '0.02em',
                        color: isSelected ? secondary : onSurfaceVariant,
                        whiteSpace: 'nowrap',
                        textOverflow: 'ellipsis',
                        transition: `color ${effectsFast}`,
                    }}
                >
                    {showCollapsedLabel ? label : null}
                </Box>
            </Box>
        </ButtonBase>
    );

    if (!isLabelVisible && resolvedTooltip) {
        return (
            <Tooltip
                title={resolvedTooltip}
                placement="right"
                disableInteractive
            >
                <span style={{ display: 'block', width: '100%' }}>
                    {button}
                </span>
            </Tooltip>
        );
    }

    return button;
}

export default Md3NavigationRail;
