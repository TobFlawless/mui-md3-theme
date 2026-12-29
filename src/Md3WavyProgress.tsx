import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { useEffect, useRef } from 'react';
import { MD3_SHAPE } from './md3Tokens.js';

export interface Md3WavyLinearProgressProps {
    /** Determinate progress value from 0 to 100. Omit for indeterminate mode. */
    value?: number;
    /** Progress color role. @default 'primary' */
    color?: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info';
    /** Overall height of the wavy indicator in px (M3 Expressive default: 10). @default 10 */
    height?: number;
    /** Accessible label. @default 'Progress' */
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

function resolveProgressColor(
    theme: Theme,
    color: NonNullable<Md3WavyLinearProgressProps['color']>,
) {
    const md3 = theme.md3?.colors;
    if (md3) {
        return {
            active: md3[color],
            track: md3.secondaryContainer,
        };
    }
    return {
        active: theme.palette[color].main,
        track: theme.palette.action.disabledBackground,
    };
}

/**
 * M3 Expressive amplitude taper: flattens smoothly near 0% and 100% progress
 * so the indicator meets its ends cleanly (matching WavyProgressIndicatorDefaults).
 */
function amplitudeFactor(progress: number): number {
    if (progress <= 0.02 || progress >= 0.98) return 0;
    if (progress < 0.1) return (progress - 0.02) / 0.08;
    if (progress > 0.9) return (0.98 - progress) / 0.08;
    return 1;
}

/** Standard Material emphasized cubic-bezier approximation for smooth sweep growth. */
function easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Builds a smooth sinusoidal horizontal wave path between x1 and x2. */
function buildLinearWavePath(
    x1: number,
    x2: number,
    midY: number,
    amplitude: number,
    wavelength: number,
    phase: number,
): string {
    const span = x2 - x1;
    if (span <= 0.5) return '';
    if (amplitude <= 0.05) {
        return `M ${x1.toFixed(2)} ${midY.toFixed(2)} L ${x2.toFixed(2)} ${midY.toFixed(2)}`;
    }
    const steps = Math.max(8, Math.ceil(span / 2.5));
    let d = '';
    for (let i = 0; i <= steps; i++) {
        const x = x1 + (span * i) / steps;
        const y =
            midY +
            amplitude * Math.sin(((x - phase) / wavelength) * Math.PI * 2);
        d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)} `;
    }
    return d.trim();
}

/**
 * Material Design 3 Expressive Wavy Linear Progress Indicator.
 * Renders a smoothly traveling sinusoidal wave for the active progress segment,
 * separated by a clean `4dp` gap from the inactive rounded track and trailing stop dot.
 */
export function Md3WavyLinearProgress({
    value,
    color = 'primary',
    height = 10,
    'aria-label': ariaLabel = 'Progress',
    sx,
}: Md3WavyLinearProgressProps) {
    const theme = useTheme();
    const { active, track } = resolveProgressColor(theme, color);
    const svgRef = useRef<SVGSVGElement | null>(null);
    const activePathRef = useRef<SVGPathElement | null>(null);
    const trackLeftRef = useRef<SVGLineElement | null>(null);
    const trackRightRef = useRef<SVGLineElement | null>(null);

    const isDeterminate = value !== undefined;
    const clamped = isDeterminate ? Math.max(0, Math.min(100, value)) : 0;
    const valueRef = useRef(clamped);
    // Draws the current value once; only set while reduced motion keeps the animation loop off
    const redrawRef = useRef<(() => void) | null>(null);

    // Must stay above the animation effect, which reads valueRef for its first frame
    useEffect(() => {
        valueRef.current = clamped;
        redrawRef.current?.();
    }, [clamped]);

    const strokeW = 4;
    const capPad = strokeW / 2;
    const midY = height / 2;
    const maxAmp = Math.max(1.5, height / 2 - capPad - 0.5);
    const wavelength = 32;
    // Center-to-center gap: 2px cap + 4px visual gap + 2px cap = 8px
    const centerGap = strokeW + 4;

    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let rafId = 0;
        let startTime: number | null = null;

        const renderFrame = (elapsedMs: number) => {
            const width = svgRef.current?.clientWidth || 300;
            const usableStart = capPad;
            const usableEnd = Math.max(capPad, width - capPad);
            const usableSpan = usableEnd - usableStart;
            const phase = (elapsedMs / 1000) * wavelength;

            let activeStart = usableStart;
            let activeEnd: number;
            let amp: number;

            if (isDeterminate) {
                const progress = valueRef.current / 100;
                activeEnd = usableStart + usableSpan * progress;
                amp = maxAmp * amplitudeFactor(progress);
            } else {
                // Smooth expanding/contracting indeterminate bar sweep
                const cycle = (elapsedMs % 1800) / 1800;
                const head = easeInOutCubic(Math.min(1, cycle * 1.45));
                const tail = easeInOutCubic(Math.max(0, (cycle - 0.32) / 0.68));
                activeStart = usableStart + usableSpan * tail;
                activeEnd = usableStart + usableSpan * head;
                amp = maxAmp * amplitudeFactor(Math.max(0, head - tail));
            }

            if (activePathRef.current) {
                activePathRef.current.setAttribute(
                    'd',
                    buildLinearWavePath(
                        activeStart,
                        activeEnd,
                        midY,
                        amp,
                        wavelength,
                        phase,
                    ),
                );
            }

            if (trackLeftRef.current) {
                const leftEnd = activeStart - centerGap;
                if (!isDeterminate && leftEnd > usableStart + 1) {
                    trackLeftRef.current.setAttribute(
                        'x1',
                        String(usableStart),
                    );
                    trackLeftRef.current.setAttribute('x2', String(leftEnd));
                    trackLeftRef.current.setAttribute('opacity', '1');
                } else {
                    trackLeftRef.current.setAttribute('opacity', '0');
                }
            }

            if (trackRightRef.current) {
                const rightStart =
                    activeEnd > usableStart + 0.5
                        ? activeEnd + centerGap
                        : usableStart;
                if (rightStart < usableEnd - 1) {
                    trackRightRef.current.setAttribute(
                        'x1',
                        String(rightStart),
                    );
                    trackRightRef.current.setAttribute('x2', String(usableEnd));
                    trackRightRef.current.setAttribute('opacity', '1');
                } else {
                    trackRightRef.current.setAttribute('opacity', '0');
                }
            }
        };

        renderFrame(0);
        if (reduced) {
            redrawRef.current = () => renderFrame(0);
            return () => {
                redrawRef.current = null;
            };
        }

        const tick = (now: number) => {
            if (startTime === null) startTime = now;
            renderFrame(now - startTime);
            rafId = window.requestAnimationFrame(tick);
        };
        rafId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(rafId);
    }, [isDeterminate, height, midY, maxAmp, capPad, centerGap]);

    return (
        <Box
            role="progressbar"
            aria-label={ariaLabel}
            aria-valuemin={isDeterminate ? 0 : undefined}
            aria-valuemax={isDeterminate ? 100 : undefined}
            aria-valuenow={isDeterminate ? Math.round(clamped) : undefined}
            className="Md3WavyLinearProgress-root"
            sx={[
                {
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    width: '100%',
                    height,
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Box
                component="svg"
                ref={svgRef}
                aria-hidden="true"
                focusable="false"
                sx={{
                    width: '100%',
                    height,
                    display: 'block',
                    overflow: 'visible',
                }}
            >
                <line
                    ref={trackLeftRef}
                    y1={midY}
                    y2={midY}
                    stroke={track}
                    strokeWidth={strokeW}
                    strokeLinecap="round"
                    opacity="0"
                />
                <line
                    ref={trackRightRef}
                    y1={midY}
                    y2={midY}
                    stroke={track}
                    strokeWidth={strokeW}
                    strokeLinecap="round"
                    opacity="1"
                />
                <path
                    ref={activePathRef}
                    fill="none"
                    stroke={active}
                    strokeWidth={strokeW}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Box>

            {/* MD3 trailing stop indicator dot */}
            {isDeterminate && clamped < 100 && (
                <Box
                    aria-hidden="true"
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        insetInlineEnd: 0,
                        transform: 'translateY(-50%)',
                        width: 4,
                        height: 4,
                        borderRadius: MD3_SHAPE.full,
                        backgroundColor: active,
                        pointerEvents: 'none',
                    }}
                />
            )}
        </Box>
    );
}

export interface Md3WavyCircularProgressProps {
    /** Determinate progress value from 0 to 100. Omit for indeterminate mode. */
    value?: number;
    /** Outer diameter in px (M3 Expressive default: 48dp). @default 48 */
    size?: number;
    /** Progress color role. @default 'primary' */
    color?: 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info';
    /** Accessible label. @default 'Progress' */
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

const CIRC_CENTER = 24;
const CIRC_RADIUS = 18.5;
const CIRC_STROKE = 4;
const CIRC_WAVES = 8;
const CIRC_MAX_AMP = 1.6;
// Center-to-center angular gap: (strokeWidth 4 + 4dp visual gap) / radius
const CIRC_GAP_RAD = (CIRC_STROKE + 4) / CIRC_RADIUS;

/** Builds an open wavy arc along a circle from `startAngle` sweeping `sweepAngle` radians. */
function buildCircularWaveArc(
    startAngle: number,
    sweepAngle: number,
    amplitude: number,
    phase: number,
): string {
    if (sweepAngle <= 0.01) return '';
    // Full circle when progress === 100%
    if (sweepAngle >= Math.PI * 2 - 0.01 && amplitude <= 0.05) {
        const x1 = CIRC_CENTER + CIRC_RADIUS;
        const x2 = CIRC_CENTER - CIRC_RADIUS;
        return `M ${x1.toFixed(2)} ${CIRC_CENTER} A ${CIRC_RADIUS} ${CIRC_RADIUS} 0 1 1 ${x2.toFixed(2)} ${CIRC_CENTER} A ${CIRC_RADIUS} ${CIRC_RADIUS} 0 1 1 ${x1.toFixed(2)} ${CIRC_CENTER}`;
    }
    const steps = Math.max(12, Math.ceil((sweepAngle * 180) / Math.PI / 2.2));
    let d = '';
    for (let i = 0; i <= steps; i++) {
        const theta = startAngle + (sweepAngle * i) / steps;
        const r =
            CIRC_RADIUS + amplitude * Math.sin(CIRC_WAVES * theta - phase);
        const x = CIRC_CENTER + r * Math.cos(theta);
        const y = CIRC_CENTER + r * Math.sin(theta);
        d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)} `;
    }
    return d.trim();
}

/** Builds a clean circular arc for the remaining inactive track (never overlapping the active wave). */
function buildCircularTrackArc(startAngle: number, sweepAngle: number): string {
    if (sweepAngle <= 0.04) return '';
    if (sweepAngle >= Math.PI * 2 - 0.01) {
        const x1 = CIRC_CENTER + CIRC_RADIUS;
        const x2 = CIRC_CENTER - CIRC_RADIUS;
        return `M ${x1.toFixed(2)} ${CIRC_CENTER} A ${CIRC_RADIUS} ${CIRC_RADIUS} 0 1 1 ${x2.toFixed(2)} ${CIRC_CENTER} A ${CIRC_RADIUS} ${CIRC_RADIUS} 0 1 1 ${x1.toFixed(2)} ${CIRC_CENTER}`;
    }
    const endAngle = startAngle + sweepAngle;
    const x1 = CIRC_CENTER + CIRC_RADIUS * Math.cos(startAngle);
    const y1 = CIRC_CENTER + CIRC_RADIUS * Math.sin(startAngle);
    const x2 = CIRC_CENTER + CIRC_RADIUS * Math.cos(endAngle);
    const y2 = CIRC_CENTER + CIRC_RADIUS * Math.sin(endAngle);
    const largeArc = sweepAngle > Math.PI ? 1 : 0;
    return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${CIRC_RADIUS} ${CIRC_RADIUS} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/**
 * Material Design 3 Expressive Wavy Circular Progress Indicator.
 * Draws a continuously flowing sinusoidal active arc separated by crisp `4dp`
 * gaps from the remaining circular `secondaryContainer` track (never overlapping).
 * In indeterminate mode, the wavy arc smoothly expands, contracts, rotates, and ripples.
 */
export function Md3WavyCircularProgress({
    value,
    size = 48,
    color = 'primary',
    'aria-label': ariaLabel = 'Progress',
    sx,
}: Md3WavyCircularProgressProps) {
    const theme = useTheme();
    const { active, track } = resolveProgressColor(theme, color);
    const activePathRef = useRef<SVGPathElement | null>(null);
    const trackPathRef = useRef<SVGPathElement | null>(null);

    const isDeterminate = value !== undefined;
    const clamped = isDeterminate ? Math.max(0, Math.min(100, value)) : 0;
    const valueRef = useRef(clamped);
    valueRef.current = clamped;

    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let rafId = 0;
        let startTime: number | null = null;

        const renderFrame = (elapsedMs: number) => {
            const phase = (elapsedMs / 1000) * Math.PI * 2;
            let startAngle = -Math.PI / 2;
            let sweepAngle: number;
            let amp: number;

            if (isDeterminate) {
                const progress = valueRef.current / 100;
                sweepAngle = progress * Math.PI * 2;
                amp = CIRC_MAX_AMP * amplitudeFactor(progress);
            } else {
                // Classic Material expanding/contracting sweep + continuous global rotation
                const cycleMs = 1500;
                const cycleIndex = Math.floor(elapsedMs / cycleMs);
                const t = (elapsedMs % cycleMs) / cycleMs;

                const minSweep = 0.14 * Math.PI * 2;
                const extraSweep = 0.62 * Math.PI * 2;
                const expandPhase = Math.min(1, t * 2);
                const contractPhase = Math.max(0, t * 2 - 1);
                const headOffset = easeInOutCubic(expandPhase) * extraSweep;
                const tailOffset = easeInOutCubic(contractPhase) * extraSweep;

                const globalRotation = (elapsedMs / 2400) * Math.PI * 2;
                const baseRotation = cycleIndex * extraSweep;

                startAngle =
                    -Math.PI / 2 + globalRotation + baseRotation + tailOffset;
                sweepAngle = minSweep + (headOffset - tailOffset);
                amp = CIRC_MAX_AMP;
            }

            if (activePathRef.current) {
                activePathRef.current.setAttribute(
                    'd',
                    buildCircularWaveArc(startAngle, sweepAngle, amp, phase),
                );
            }

            if (trackPathRef.current) {
                const trackStart =
                    sweepAngle > 0.01
                        ? startAngle + sweepAngle + CIRC_GAP_RAD
                        : startAngle;
                const trackSweep =
                    sweepAngle > 0.01
                        ? Math.PI * 2 - sweepAngle - CIRC_GAP_RAD * 2
                        : Math.PI * 2;
                trackPathRef.current.setAttribute(
                    'd',
                    buildCircularTrackArc(trackStart, trackSweep),
                );
            }
        };

        renderFrame(0);
        if (reduced) {
            return;
        }

        const tick = (now: number) => {
            if (startTime === null) startTime = now;
            renderFrame(now - startTime);
            rafId = window.requestAnimationFrame(tick);
        };
        rafId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(rafId);
    }, [isDeterminate]);

    const initialProgress = isDeterminate ? clamped / 100 : 0.6;
    const initialSweep = initialProgress * Math.PI * 2;
    const initialTrackStart =
        initialSweep > 0.01
            ? -Math.PI / 2 + initialSweep + CIRC_GAP_RAD
            : -Math.PI / 2;
    const initialTrackSweep =
        initialSweep > 0.01
            ? Math.PI * 2 - initialSweep - CIRC_GAP_RAD * 2
            : Math.PI * 2;

    return (
        <Box
            role="progressbar"
            aria-label={ariaLabel}
            aria-valuemin={isDeterminate ? 0 : undefined}
            aria-valuemax={isDeterminate ? 100 : undefined}
            aria-valuenow={isDeterminate ? Math.round(clamped) : undefined}
            className="Md3WavyCircularProgress-root"
            sx={[
                {
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: size,
                    height: size,
                    flexShrink: 0,
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Box
                component="svg"
                viewBox="0 0 48 48"
                aria-hidden="true"
                focusable="false"
                sx={{
                    width: size,
                    height: size,
                    display: 'block',
                    overflow: 'visible',
                }}
            >
                <path
                    ref={trackPathRef}
                    d={buildCircularTrackArc(
                        initialTrackStart,
                        initialTrackSweep,
                    )}
                    fill="none"
                    stroke={track}
                    strokeWidth={CIRC_STROKE}
                    strokeLinecap="round"
                />
                <path
                    ref={activePathRef}
                    d={buildCircularWaveArc(
                        -Math.PI / 2,
                        initialSweep,
                        CIRC_MAX_AMP *
                            (isDeterminate
                                ? amplitudeFactor(initialProgress)
                                : 1),
                        0,
                    )}
                    fill="none"
                    stroke={active}
                    strokeWidth={CIRC_STROKE}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </Box>
        </Box>
    );
}

export default Md3WavyLinearProgress;
