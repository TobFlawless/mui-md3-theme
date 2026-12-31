import { useEffect } from 'react';

/** Visible area shorter than the layout viewport by more than this many pixels means the keyboard is open. */
const KEYBOARD_THRESHOLD_PX = 100;

/**
 * Keeps dialogs and bottom sheets of `createMd3Theme` above the on-screen keyboard. Call it once at the app root.
 *
 * While the keyboard is open it publishes the visible area on the root element as `--tss-vv-top`,
 * `--tss-vv-height` and `data-tss-keyboard="open"`. Without a keyboard nothing is set.
 */
export function useKeyboardViewport(): void {
    useEffect(() => {
        const viewport = window.visualViewport;
        if (!viewport) {
            return;
        }
        const root = document.documentElement;
        const clear = () => {
            delete root.dataset.tssKeyboard;
            root.style.removeProperty('--tss-vv-top');
            root.style.removeProperty('--tss-vv-height');
        };
        const update = () => {
            // Pinch-zoom shrinks the visible area too: height * scale leaves only what the keyboard covers
            const coveredHeight =
                window.innerHeight - viewport.height * viewport.scale;
            if (coveredHeight > KEYBOARD_THRESHOLD_PX) {
                root.dataset.tssKeyboard = 'open';
                root.style.setProperty(
                    '--tss-vv-top',
                    `${viewport.offsetTop}px`,
                );
                root.style.setProperty(
                    '--tss-vv-height',
                    `${viewport.height}px`,
                );
            } else {
                clear();
            }
        };
        update();
        viewport.addEventListener('resize', update);
        viewport.addEventListener('scroll', update);
        return () => {
            viewport.removeEventListener('resize', update);
            viewport.removeEventListener('scroll', update);
            clear();
        };
    }, []);
}
