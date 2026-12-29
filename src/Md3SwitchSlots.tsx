import ButtonBase, { type ButtonBaseProps } from '@mui/material/ButtonBase';
import type { SwitchOwnerState } from '@mui/material/Switch';
import { styled } from '@mui/material/styles';
import { forwardRef, type ElementType, type HTMLAttributes } from 'react';

export interface Md3SwitchBaseSlotProps extends ButtonBaseProps<'span'> {
    component?: ElementType;
    hideIcons?: boolean;
    ownerState?: SwitchOwnerState;
}

/**
 * Custom `switchBase` slot for `MuiSwitch` that strips MD3-specific props
 * (`hideIcons`, `ownerState`) before forwarding to `ButtonBase` so React never
 * warns about unknown DOM attributes.
 */
export const Md3SwitchBaseSlot = forwardRef<
    HTMLSpanElement,
    Md3SwitchBaseSlotProps
>(function Md3SwitchBaseSlot(
    { hideIcons, ownerState, component = 'span', ...props },
    ref,
) {
    void hideIcons;
    void ownerState;
    return <ButtonBase ref={ref} component={component} {...props} />;
});

const Md3SwitchThumbRoot = styled('span', {
    name: 'MuiSwitch',
    slot: 'Thumb',
})<{ ownerState?: SwitchOwnerState }>({
    boxSizing: 'border-box',
    borderRadius: '50%',
});

export interface Md3SwitchThumbSlotProps extends HTMLAttributes<HTMLSpanElement> {
    ownerState?: SwitchOwnerState;
}

/**
 * Custom `thumb` slot for `MuiSwitch` that renders Material Design 3 check (on)
 * and dash (off) icons inside the handle unless `hideIcons` is `true`.
 *
 * Both SVG icons stay mounted and transition via CSS on `.Mui-checked` so both
 * controlled and uncontrolled switches animate smoothly without remounting.
 */
export const Md3SwitchThumbSlot = forwardRef<
    HTMLSpanElement,
    Md3SwitchThumbSlotProps
>(function Md3SwitchThumbSlot({ ownerState, ...props }, ref) {
    const showIcons = !ownerState?.hideIcons;

    return (
        <Md3SwitchThumbRoot ref={ref} ownerState={ownerState} {...props}>
            {showIcons && (
                <>
                    <svg
                        className="Md3Switch-icon Md3Switch-iconOff"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                        data-testid="md3-switch-icon-off"
                    >
                        <path d="M5 10.75h14v2.5H5z" fill="currentColor" />
                    </svg>
                    <svg
                        className="Md3Switch-icon Md3Switch-iconOn"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        focusable="false"
                        data-testid="md3-switch-icon-on"
                    >
                        <path
                            d="M9.55 18.2 3.65 12.3l1.625-1.625L9.55 14.95l9.175-9.175L20.35 7.4Z"
                            fill="currentColor"
                        />
                    </svg>
                </>
            )}
        </Md3SwitchThumbRoot>
    );
});
