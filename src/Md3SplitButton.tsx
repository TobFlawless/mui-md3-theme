import Box from '@mui/material/Box';
import Button, { type ButtonProps } from '@mui/material/Button';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { useId, useState, type MouseEvent, type ReactNode } from 'react';
import {
    MD3_MOTION,
    MD3_PILL_ANIMATABLE_RADIUS,
    MD3_SHAPE,
} from './md3Tokens.js';

export type Md3SplitButtonVariant =
    'contained' | 'tonal' | 'outlined' | 'elevated';

export interface Md3SplitButtonAction {
    id: string;
    label: ReactNode;
    icon?: ReactNode;
    disabled?: boolean;
    onClick: () => void;
}

export interface Md3SplitButtonProps {
    /** Label for the leading primary action button. */
    label: ReactNode;
    /** Optional leading icon on the primary action button. */
    startIcon?: ReactNode;
    /** Click handler for the leading primary action button. */
    onClick: (event: MouseEvent<HTMLButtonElement>) => void;
    /** Secondary menu actions shown when the trailing chevron button is pressed. */
    actions: Md3SplitButtonAction[];
    /** MD3 button visual variant. @default 'contained' */
    variant?: Md3SplitButtonVariant;
    /** Button color role. @default 'primary' */
    color?: ButtonProps['color'];
    /** Button size. @default 'medium' */
    size?: ButtonProps['size'];
    /** Disable both halves of the split button. @default false */
    disabled?: boolean;
    /** Show loading state on the primary action button. @default false */
    loading?: boolean;
    /** Accessible label for the trailing dropdown trigger. @default 'More options' */
    menuAriaLabel?: string;
    sx?: SxProps<Theme>;
}

function ChevronDownSvg({ rotated }: { rotated: boolean }) {
    const theme = useTheme();
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;
    return (
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            style={{
                display: 'block',
                transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: `transform ${spatialFast}`,
            }}
        >
            <path
                d="M12 15.4 6 9.4l1.4-1.4 4.6 4.6 4.6-4.6L18 9.4Z"
                fill="currentColor"
            />
        </svg>
    );
}

/**
 * Material Design 3 Expressive Split Button combining a primary pill action button
 * with a connected dropdown trigger separated by a `2dp` gap and `4dp` inner corners
 * that morph smoothly when pressed or opened.
 */
export function Md3SplitButton({
    label,
    startIcon,
    onClick,
    actions,
    variant = 'contained',
    color = 'primary',
    size = 'medium',
    disabled = false,
    loading = false,
    menuAriaLabel = 'More options',
    sx,
}: Md3SplitButtonProps) {
    const menuId = useId();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const open = Boolean(anchorEl);

    const innerRadius = MD3_SHAPE.extraSmall;
    const outerRadius = MD3_PILL_ANIMATABLE_RADIUS;
    const trailingMinWidth = size === 'small' ? 34 : size === 'large' ? 48 : 42;

    const handleToggleMenu = (event: MouseEvent<HTMLButtonElement>) => {
        setAnchorEl((prev) => (prev ? null : event.currentTarget));
    };

    const handleClose = () => setAnchorEl(null);

    return (
        <Box
            className="Md3SplitButton-root"
            sx={[
                {
                    display: 'inline-flex',
                    alignItems: 'stretch',
                    gap: '2px',
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Button
                variant={variant}
                color={color}
                size={size}
                disabled={disabled}
                loading={loading}
                startIcon={startIcon}
                onClick={onClick}
                sx={{
                    borderTopLeftRadius: outerRadius,
                    borderBottomLeftRadius: outerRadius,
                    borderTopRightRadius: innerRadius,
                    borderBottomRightRadius: innerRadius,
                    paddingRight: size === 'small' ? '12px' : '16px',
                }}
            >
                {label}
            </Button>
            <Button
                variant={variant}
                color={color}
                size={size}
                disabled={disabled || actions.length === 0}
                aria-label={menuAriaLabel}
                aria-haspopup="menu"
                aria-expanded={open ? 'true' : 'false'}
                aria-controls={open ? menuId : undefined}
                onClick={handleToggleMenu}
                sx={{
                    minWidth: trailingMinWidth,
                    paddingInline: 0,
                    borderTopLeftRadius: open ? outerRadius : innerRadius,
                    borderBottomLeftRadius: open ? outerRadius : innerRadius,
                    borderTopRightRadius: outerRadius,
                    borderBottomRightRadius: outerRadius,
                }}
            >
                <ChevronDownSvg rotated={open} />
            </Button>
            <Menu
                id={menuId}
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                {actions.map((action) => (
                    <MenuItem
                        key={action.id}
                        disabled={action.disabled}
                        onClick={() => {
                            handleClose();
                            action.onClick();
                        }}
                    >
                        {action.icon && (
                            <ListItemIcon>{action.icon}</ListItemIcon>
                        )}
                        <ListItemText>{action.label}</ListItemText>
                    </MenuItem>
                ))}
            </Menu>
        </Box>
    );
}

export default Md3SplitButton;
