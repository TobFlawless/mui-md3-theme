import Box from '@mui/material/Box';
import { useTheme, type SxProps, type Theme } from '@mui/material/styles';
import { useEffect, useRef } from 'react';
import { MD3_SHAPE } from './md3Tokens.js';

export interface Md3LoadingIndicatorProps {
    /** Outer indicator size in px (M3 Expressive default: 48dp). @default 48 */
    size?: number;
    /**
     * Wrap the morphing shape in an MD3 circular `primaryContainer` badge
     * (M3 Expressive "Contained loading indicator").
     * @default false
     */
    contained?: boolean;
    /** Accessible status label. @default 'Loading' */
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

interface Point2D {
    x: number;
    y: number;
}

const CENTER = 24;
const SAMPLE_COUNT = 64;
const STEP_MS = 650;

/** Signed distance to a regular n-gon with corner rounding. */
function sdRoundedRegularPolygon(
    x: number,
    y: number,
    sides: number,
    inradius: number,
    cornerRadius: number,
): number {
    const sector = (Math.PI * 2) / sides;
    const halfSector = sector / 2;
    const angle = Math.atan2(y, x);
    // Fold point into the first half-sector symmetric around +x axis
    const wrapped =
        ((((angle + halfSector) % sector) + sector) % sector) - halfSector;
    const dist = Math.hypot(x, y);
    const px = dist * Math.cos(Math.abs(wrapped));
    const py = dist * Math.sin(Math.abs(wrapped));

    const innerInradius = inradius - cornerRadius;
    const halfEdge = innerInradius * Math.tan(halfSector);
    const dx = px - innerInradius;
    const dy = Math.max(py - halfEdge, 0);
    return (
        Math.hypot(Math.max(dx, 0), dy) +
        Math.min(Math.max(dx, py - halfEdge), 0) -
        cornerRadius
    );
}

/** Signed distance to a horizontal capsule (pill) centered at origin. */
function sdPill(
    x: number,
    y: number,
    halfLength: number,
    radius: number,
): number {
    const px = Math.abs(x) - halfLength;
    return Math.hypot(Math.max(px, 0), y) - radius;
}

/** Solve sdf(r cos θ, r sin θ) = 0 along ray θ via bisection. */
function solvePolarRadius(
    sdf: (x: number, y: number) => number,
    theta: number,
    maxR = 24,
): number {
    const c = Math.cos(theta);
    const s = Math.sin(theta);
    let lo = 0;
    let hi = maxR;
    for (let i = 0; i < 18; i++) {
        const mid = (lo + hi) * 0.5;
        if (sdf(mid * c, mid * s) <= 0) {
            lo = mid;
        } else {
            hi = mid;
        }
    }
    return (lo + hi) * 0.5;
}

function sampleShape(radiusAt: (theta: number) => number): Point2D[] {
    const pts: Point2D[] = [];
    for (let i = 0; i < SAMPLE_COUNT; i++) {
        const theta = (i / SAMPLE_COUNT) * Math.PI * 2;
        const r = radiusAt(theta);
        pts.push({
            x: CENTER + r * Math.cos(theta),
            y: CENTER + r * Math.sin(theta),
        });
    }
    return pts;
}

/**
 * The 7 official Material 3 Expressive LoadingIndicator polygons, all sampled
 * at identical polar indices so consecutive shapes morph smoothly without seams:
 * SoftBurst -> Cookie9Sided -> Pentagon -> Pill -> Sunny -> Cookie4Sided -> Oval
 */
const MORPH_SHAPES: Point2D[][] = [
    // 1. SoftBurst (10-petal scalloped starburst)
    sampleShape((t) => 16.0 + 3.1 * Math.cos(10 * t)),
    // 2. Cookie9Sided (9-lobe rounded cookie)
    sampleShape((t) => 17.2 + 1.8 * Math.cos(9 * t)),
    // 3. Rounded Pentagon
    sampleShape((t) =>
        solvePolarRadius(
            (x, y) => sdRoundedRegularPolygon(x, y, 5, 16.2, 5.2),
            t - Math.PI / 2,
        ),
    ),
    // 4. Pill (horizontal stadium)
    sampleShape((t) => solvePolarRadius((x, y) => sdPill(x, y, 6.8, 11.6), t)),
    // 5. Sunny (8-ray soft sun)
    sampleShape((t) => 16.1 + 2.9 * Math.cos(8 * t)),
    // 6. Cookie4Sided (iconic 4-leaf clover)
    sampleShape((t) => 15.8 + 3.3 * Math.cos(4 * t)),
    // 7. Soft Oval
    sampleShape((t) => {
        const a = 19.0;
        const b = 13.6;
        const c = Math.cos(t);
        const s = Math.sin(t);
        return (a * b) / Math.hypot(b * c, a * s);
    }),
];

/** Converts a closed point loop into a C1-smooth quadratic midpoint SVG path. */
function pointsToSmoothPath(points: Point2D[]): string {
    const n = points.length;
    const last = points[n - 1];
    const first = points[0];
    const startX = (last.x + first.x) * 0.5;
    const startY = (last.y + first.y) * 0.5;
    let d = `M${startX.toFixed(2)} ${startY.toFixed(2)}`;
    for (let i = 0; i < n; i++) {
        const curr = points[i];
        const next = points[(i + 1) % n];
        const mx = (curr.x + next.x) * 0.5;
        const my = (curr.y + next.y) * 0.5;
        d += `Q${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
    }
    return `${d}Z`;
}

/** Underdamped M3 Expressive spring (dampingRatio ≈ 0.6) for snappy morph overshoot. */
function expressiveSpring(u: number): number {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    const zeta = 0.6;
    const omega = 10.5;
    const omegaD = omega * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-zeta * omega * u);
    const raw =
        1 -
        decay *
            (Math.cos(omegaD * u) +
                (zeta / Math.sqrt(1 - zeta * zeta)) * Math.sin(omegaD * u));
    // Smoothly blend the tiny residual tail into exact 1.0 over the final 8%
    if (u > 0.92) {
        const blend = (u - 0.92) / 0.08;
        return raw + (1 - raw) * blend;
    }
    return raw;
}

const INITIAL_PATH = pointsToSmoothPath(MORPH_SHAPES[0]);

/**
 * Material Design 3 Expressive morphing-shape loading indicator for short,
 * indeterminate wait times. Continuously morphs at 60fps across the 7 official
 * M3 Expressive silhouettes (`SoftBurst`, `Cookie9Sided`, `Pentagon`, `Pill`,
 * `Sunny`, `Cookie4Sided`, `Oval`) with underdamped spring physics and smooth
 * rotation, mutating the SVG path directly with zero per-frame React re-renders.
 */
export function Md3LoadingIndicator({
    size = 48,
    contained = false,
    'aria-label': ariaLabel = 'Loading',
    sx,
}: Md3LoadingIndicatorProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const pathRef = useRef<SVGPathElement | null>(null);
    const groupRef = useRef<SVGGElement | null>(null);

    useEffect(() => {
        const reduced =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduced) {
            return;
        }

        const buffer: Point2D[] = Array.from({ length: SAMPLE_COUNT }, () => ({
            x: 0,
            y: 0,
        }));
        let rafId = 0;
        let startTime: number | null = null;

        const tick = (now: number) => {
            if (startTime === null) {
                startTime = now;
            }
            const elapsed = now - startTime;
            const totalSteps = elapsed / STEP_MS;
            const stepIndex = Math.floor(totalSteps);
            const localProgress = totalSteps - stepIndex;
            const eased = expressiveSpring(localProgress);

            const fromShape = MORPH_SHAPES[stepIndex % MORPH_SHAPES.length];
            const toShape = MORPH_SHAPES[(stepIndex + 1) % MORPH_SHAPES.length];

            for (let i = 0; i < SAMPLE_COUNT; i++) {
                buffer[i].x =
                    fromShape[i].x + (toShape[i].x - fromShape[i].x) * eased;
                buffer[i].y =
                    fromShape[i].y + (toShape[i].y - fromShape[i].y) * eased;
            }

            if (pathRef.current) {
                pathRef.current.setAttribute('d', pointsToSmoothPath(buffer));
            }
            if (groupRef.current) {
                // M3 Expressive: +90deg spring quarter-turn per morph + gentle continuous drift
                const rotationDeg =
                    (stepIndex + eased) * 90 + (elapsed / 4666) * 360;
                groupRef.current.setAttribute(
                    'transform',
                    `rotate(${(rotationDeg % 360).toFixed(2)} ${CENTER} ${CENTER})`,
                );
            }

            rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        return () => window.cancelAnimationFrame(rafId);
    }, []);

    const activeColor = contained
        ? (colors?.onPrimaryContainer ?? theme.palette.primary.contrastText)
        : (colors?.primary ?? theme.palette.primary.main);
    const containerBg = contained
        ? (colors?.primaryContainer ?? theme.palette.primary.light)
        : 'transparent';
    // M3 Expressive spec: 38dp active indicator inside 48dp container (~79%)
    const svgSize = contained ? Math.round(size * 0.78) : size;

    return (
        <Box
            role="progressbar"
            aria-label={ariaLabel}
            className="Md3LoadingIndicator-root"
            data-contained={contained ? 'true' : 'false'}
            sx={[
                {
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: size,
                    height: size,
                    borderRadius: MD3_SHAPE.full,
                    backgroundColor: containerBg,
                    color: activeColor,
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
                    width: svgSize,
                    height: svgSize,
                    display: 'block',
                    overflow: 'visible',
                }}
            >
                <g ref={groupRef}>
                    <path ref={pathRef} d={INITIAL_PATH} fill="currentColor" />
                </g>
            </Box>
        </Box>
    );
}

export default Md3LoadingIndicator;
