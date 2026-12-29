import Box from '@mui/material/Box';
import ToggleButton, {
    type ToggleButtonProps,
} from '@mui/material/ToggleButton';
import Tooltip from '@mui/material/Tooltip';
import { useTheme } from '@mui/material/styles';
import { useRef, useState, type ReactNode } from 'react';

export interface Md3ExpressiveToggleButtonProps extends Omit<
    ToggleButtonProps,
    'children'
> {
    /** Icon displayed in both unselected (compact) and selected (expanded) states. */
    icon: ReactNode;
    /** Text label that expands smoothly with an M3 spatial spring when selected. */
    label: ReactNode;
    /** Optional tooltip shown while collapsed (defaults to string `label`). */
    tooltip?: string;
}

/**
 * Material 3 Expressive toggle button: unselected items show only their icon,
 * while the selected item smoothly expands its label using a CSS grid spatial spring.
 *
 * Works both standalone (`selected={...}`) and as a direct child of MUI's
 * `<ToggleButtonGroup>` (where selection state flows via `.Mui-selected`).
 * Always keeps a stable `<Tooltip>` wrapper so React never unmounts the `<button>`
 * across selection changes and all CSS shape/layout transitions run smoothly.
 */
export function Md3ExpressiveToggleButton({
    icon,
    label,
    tooltip,
    selected,
    onClick,
    sx,
    'aria-label': ariaLabel,
    ...rest
}: Md3ExpressiveToggleButtonProps) {
    const theme = useTheme();
    const spatial = theme.md3?.motion.spatial.default.css ?? '360ms ease';
    const spatialFast = theme.md3?.motion.spatial.fast.css ?? '220ms ease';
    const effects = theme.md3?.motion.effects.fast.css ?? '150ms ease';

    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const [tooltipOpen, setTooltipOpen] = useState(false);

    const resolvedAriaLabel =
        ariaLabel ?? (typeof label === 'string' ? label : undefined);
    const resolvedTooltip = tooltip ?? (typeof label === 'string' ? label : '');

    const handleTooltipOpen = () => {
        if (!resolvedTooltip || selected) {
            return;
        }
        if (buttonRef.current?.getAttribute('aria-pressed') === 'true') {
            return;
        }
        setTooltipOpen(true);
    };

    const handleTooltipClose = () => {
        setTooltipOpen(false);
    };

    const handleClick: NonNullable<ToggleButtonProps['onClick']> = (
        event,
        buttonValue,
    ) => {
        setTooltipOpen(false);
        onClick?.(event, buttonValue);
    };

    return (
        <Tooltip
            title={resolvedTooltip}
            open={resolvedTooltip && !selected ? tooltipOpen : false}
            onOpen={handleTooltipOpen}
            onClose={handleTooltipClose}
        >
            <ToggleButton
                ref={buttonRef}
                selected={selected}
                aria-label={resolvedAriaLabel}
                onClick={handleClick}
                sx={[
                    {
                        minWidth: 42,
                        paddingInline: '10px',
                        '& .Md3ExpressiveToggle-icon': {
                            display: 'inline-flex',
                            alignItems: 'center',
                            transition: `transform ${spatialFast}`,
                            transform: 'scale(1)',
                        },
                        '& .Md3ExpressiveToggle-label': {
                            display: 'grid',
                            gridTemplateColumns: '0fr',
                            opacity: 0,
                            marginLeft: 0,
                            transition: `grid-template-columns ${spatial}, opacity ${effects}, margin-left ${spatial}`,
                        },
                        '&.Mui-selected': {
                            paddingInline: '14px',
                            '& .Md3ExpressiveToggle-icon': {
                                transform: 'scale(1.05)',
                            },
                            '& .Md3ExpressiveToggle-label': {
                                gridTemplateColumns: '1fr',
                                opacity: 1,
                                marginLeft: '7px',
                            },
                        },
                    },
                    ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
                ]}
                {...rest}
            >
                <Box
                    component="span"
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Box component="span" className="Md3ExpressiveToggle-icon">
                        {icon}
                    </Box>
                    <Box component="span" className="Md3ExpressiveToggle-label">
                        <Box
                            component="span"
                            sx={{
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {label}
                        </Box>
                    </Box>
                </Box>
            </ToggleButton>
        </Tooltip>
    );
}

export default Md3ExpressiveToggleButton;
