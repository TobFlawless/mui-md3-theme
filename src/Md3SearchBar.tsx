import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import {
    alpha,
    useTheme,
    type SxProps,
    type Theme,
} from '@mui/material/styles';
import {
    useRef,
    useState,
    type ChangeEvent,
    type KeyboardEvent,
    type ReactNode,
} from 'react';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export interface Md3SearchBarProps {
    /** Controlled search query string. */
    value?: string;
    /** Initial value when uncontrolled. @default '' */
    defaultValue?: string;
    /** Called when the search input value changes. */
    onChange?: (value: string) => void;
    /** Called when the user submits via Enter. */
    onSubmit?: (value: string) => void;
    /** Placeholder text. @default 'Search' */
    placeholder?: string;
    /** Accessible label for the search input. @default 'Search' */
    'aria-label'?: string;
    /** Custom leading icon (defaults to Material search icon). */
    leadingIcon?: ReactNode;
    /** Optional trailing element(s) such as a filter icon or user avatar. */
    trailing?: ReactNode;
    /** Show a clear button when the query is non-empty. @default true */
    clearable?: boolean;
    /** Accessible label for the clear button. @default 'Clear search' */
    clearAriaLabel?: string;
    /** Optional docked results view rendered inside an expanded `28dp` MD3 container when open. */
    children?: ReactNode;
    /** Explicitly control whether the docked results panel is open (defaults to open on focus when `children` is present). */
    open?: boolean;
    /** Called when docked results panel open state changes. */
    onOpenChange?: (open: boolean) => void;
    /** Fill parent container width. @default true */
    fullWidth?: boolean;
    disabled?: boolean;
    sx?: SxProps<Theme>;
}

function SearchSvg() {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="m19.6 21-6.3-6.3q-.75.6-1.725.95Q10.6 16 9.5 16q-2.725 0-4.612-1.887Q3 12.225 3 9.5q0-2.725 1.888-4.613Q6.775 3 9.5 3t4.613 1.887Q16 6.775 16 9.5q0 1.1-.35 2.075-.35.975-.95 1.725l6.3 6.3-1.4 1.4ZM9.5 14q1.875 0 3.188-1.312Q14 11.375 14 9.5q0-1.875-1.312-3.188Q11.375 5 9.5 5 7.625 5 6.312 6.312 5 7.625 5 9.5q0 1.875 1.312 3.188Q7.625 14 9.5 14Z"
                fill="currentColor"
            />
        </svg>
    );
}

function ClearSvg() {
    return (
        <svg
            width="20"
            height="20"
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
 * Material Design 3 Search Bar (`56dp` full-pill `surfaceContainerHigh` container)
 * with optional docked Search View results panel (`28dp` corners).
 */
export function Md3SearchBar({
    value: valueProp,
    defaultValue = '',
    onChange,
    onSubmit,
    placeholder = 'Search',
    'aria-label': ariaLabel = 'Search',
    leadingIcon,
    trailing,
    clearable = true,
    clearAriaLabel = 'Clear search',
    children,
    open: openProp,
    onOpenChange,
    fullWidth = true,
    disabled = false,
    sx,
}: Md3SearchBarProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const inputRef = useRef<HTMLInputElement | null>(null);

    const [internalValue, setInternalValue] = useState(defaultValue);
    const isControlled = valueProp !== undefined;
    const value = isControlled ? valueProp : internalValue;

    const [internalOpen, setInternalOpen] = useState(false);
    const isOpenControlled = openProp !== undefined;
    const hasDropdown = Boolean(children);
    const open = hasDropdown && (isOpenControlled ? openProp : internalOpen);

    const setOpen = (next: boolean) => {
        if (!isOpenControlled) {
            setInternalOpen(next);
        }
        onOpenChange?.(next);
    };

    const setValue = (next: string) => {
        if (!isControlled) {
            setInternalValue(next);
        }
        onChange?.(next);
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            onSubmit?.(value);
        } else if (event.key === 'Escape') {
            if (open) {
                setOpen(false);
            } else if (value) {
                setValue('');
            }
        }
    };

    const handleClear = () => {
        setValue('');
        inputRef.current?.focus();
    };

    const surfaceBg =
        colors?.surfaceContainerHigh ?? theme.palette.background.paper;
    const onSurface = colors?.onSurface ?? theme.palette.text.primary;
    const onSurfaceVariant =
        colors?.onSurfaceVariant ?? theme.palette.text.secondary;
    const outlineVariant = colors?.outlineVariant ?? theme.palette.divider;
    const effectsFast =
        theme.md3?.motion.effects.fast.css ?? MD3_MOTION.effects.fast.css;

    return (
        <Box
            className="Md3SearchBar-root"
            onBlur={(event) => {
                if (
                    open &&
                    !event.currentTarget.contains(
                        event.relatedTarget as Node | null,
                    )
                ) {
                    setOpen(false);
                }
            }}
            sx={[
                {
                    position: 'relative',
                    width: fullWidth ? '100%' : 'auto',
                    minWidth: 260,
                    maxWidth: fullWidth ? undefined : 720,
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Box
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: surfaceBg,
                    color: onSurface,
                    borderRadius: open
                        ? `${MD3_SHAPE.extraLarge}px`
                        : `${MD3_SHAPE.extraLarge}px`,
                    boxShadow: open ? theme.shadows[3] : 'none',
                    border: `1px solid ${open ? outlineVariant : 'transparent'}`,
                    overflow: 'hidden',
                    transition: `box-shadow ${effectsFast}, border-color ${effectsFast}, background-color ${effectsFast}`,
                    '&:hover:not(:focus-within)': disabled
                        ? undefined
                        : {
                              backgroundImage: `linear-gradient(${alpha(onSurface, 0.05)}, ${alpha(onSurface, 0.05)})`,
                          },
                    '&:focus-within': {
                        borderColor:
                            colors?.outline ?? theme.palette.primary.main,
                    },
                }}
            >
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        height: 56,
                        paddingInline: '16px',
                        gap: '12px',
                    }}
                >
                    <Box
                        component="span"
                        sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            color: onSurfaceVariant,
                            flexShrink: 0,
                        }}
                    >
                        {leadingIcon ?? <SearchSvg />}
                    </Box>

                    <Box
                        component="input"
                        ref={inputRef}
                        type="search"
                        value={value}
                        disabled={disabled}
                        placeholder={placeholder}
                        aria-label={ariaLabel}
                        onChange={handleChange}
                        onFocus={() => {
                            if (hasDropdown) setOpen(true);
                        }}
                        onKeyDown={handleKeyDown}
                        sx={{
                            flex: 1,
                            minWidth: 0,
                            height: '100%',
                            border: 0,
                            outline: 'none',
                            backgroundColor: 'transparent',
                            color: onSurface,
                            font: 'inherit',
                            fontSize: '1rem',
                            '&::placeholder': {
                                color: onSurfaceVariant,
                                opacity: 1,
                            },
                            '&::-webkit-search-cancel-button': {
                                WebkitAppearance: 'none',
                                appearance: 'none',
                            },
                        }}
                    />

                    {clearable && value.length > 0 && !disabled && (
                        <IconButton
                            size="small"
                            aria-label={clearAriaLabel}
                            onClick={handleClear}
                            sx={{ color: onSurfaceVariant }}
                        >
                            <ClearSvg />
                        </IconButton>
                    )}

                    {trailing && (
                        <Box
                            sx={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                flexShrink: 0,
                            }}
                        >
                            {trailing}
                        </Box>
                    )}
                </Box>

                {open && (
                    <Box
                        className="Md3SearchBar-results"
                        data-testid="md3-search-results"
                    >
                        <Divider sx={{ borderColor: outlineVariant }} />
                        <Box sx={{ p: 1.5 }}>{children}</Box>
                    </Box>
                )}
            </Box>
        </Box>
    );
}

export default Md3SearchBar;
