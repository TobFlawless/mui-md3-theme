import { cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useKeyboardViewport } from './index.js';

function setViewport(height: number, scale = 1, offsetTop = 0) {
    const viewport = Object.assign(new EventTarget(), {
        height,
        scale,
        offsetTop,
    });
    vi.stubGlobal('innerHeight', 800);
    vi.stubGlobal('visualViewport', viewport);
    return viewport;
}

const root = document.documentElement;

describe('useKeyboardViewport', () => {
    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
    });

    it('publishes the visible area while the keyboard is open and clears it when it closes', () => {
        const viewport = setViewport(800);
        renderHook(() => useKeyboardViewport());
        expect(root.dataset.tssKeyboard).toBeUndefined();

        Object.assign(viewport, { height: 450, offsetTop: 40 });
        viewport.dispatchEvent(new Event('resize'));
        expect(root.dataset.tssKeyboard).toBe('open');
        expect(root.style.getPropertyValue('--tss-vv-top')).toBe('40px');
        expect(root.style.getPropertyValue('--tss-vv-height')).toBe('450px');

        Object.assign(viewport, { height: 800, offsetTop: 0 });
        viewport.dispatchEvent(new Event('resize'));
        expect(root.dataset.tssKeyboard).toBeUndefined();
        expect(root.style.getPropertyValue('--tss-vv-height')).toBe('');
    });

    it('does not mistake pinch-zoom for the keyboard', () => {
        setViewport(400, 2);
        renderHook(() => useKeyboardViewport());
        expect(root.dataset.tssKeyboard).toBeUndefined();
    });

    it('detects the keyboard while zoomed in', () => {
        setViewport(225, 2);
        renderHook(() => useKeyboardViewport());
        expect(root.dataset.tssKeyboard).toBe('open');
    });

    it('clears everything on unmount', () => {
        setViewport(450);
        const { unmount } = renderHook(() => useKeyboardViewport());
        expect(root.dataset.tssKeyboard).toBe('open');
        unmount();
        expect(root.dataset.tssKeyboard).toBeUndefined();
        expect(root.style.getPropertyValue('--tss-vv-top')).toBe('');
    });
});
