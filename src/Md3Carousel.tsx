import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import {
    alpha,
    useTheme,
    type SxProps,
    type Theme,
} from '@mui/material/styles';
import { useRef, type ReactNode } from 'react';
import { Md3IconButton } from './Md3IconButton.js';
import { MD3_MOTION, MD3_SHAPE } from './md3Tokens.js';

export type Md3CarouselVariant = 'multi-browse' | 'hero' | 'uncontained';

export interface Md3CarouselItem {
    id: string;
    /** Optional visual content (image, card media, gradient artwork, etc.). */
    content: ReactNode;
    /** Optional overlay title displayed along the bottom edge. */
    title?: ReactNode;
    /** Optional secondary caption below `title`. */
    subtitle?: ReactNode;
    /** Accessible label when `title` is omitted or non-string. */
    ariaLabel?: string;
    onClick?: () => void;
}

export interface Md3CarouselProps {
    items: Md3CarouselItem[];
    /**
     * - `'hero'`: wide focal item followed by smaller preview items.
     * - `'multi-browse'`: graduated large / medium / small item widths.
     * - `'uncontained'`: uniform scrollable items.
     * @default 'multi-browse'
     */
    variant?: Md3CarouselVariant;
    /** Carousel viewport height in px. @default 220 */
    height?: number;
    /** Show previous / next tonal navigation controls. @default true */
    showControls?: boolean;
    /** Accessible carousel landmark label. @default 'Carousel' */
    'aria-label'?: string;
    sx?: SxProps<Theme>;
}

function ChevronLeftSvg() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="m14 18-6-6 6-6 1.4 1.4-4.6 4.6 4.6 4.6Z"
                fill="currentColor"
            />
        </svg>
    );
}

function ChevronRightSvg() {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
        >
            <path
                d="M12.6 12 8 7.4 9.4 6l6 6-6 6L8 16.6Z"
                fill="currentColor"
            />
        </svg>
    );
}

function itemWidthFor(variant: Md3CarouselVariant, index: number): string {
    if (variant === 'uncontained') {
        return '240px';
    }
    if (variant === 'hero') {
        if (index === 0) return '62%';
        return index % 2 === 1 ? '26%' : '18%';
    }
    // multi-browse graduated cadence
    const cycle = index % 3;
    if (cycle === 0) return '44%';
    if (cycle === 1) return '30%';
    return '20%';
}

/**
 * Material Design 3 Expressive Carousel with `28dp` rounded item containers,
 * smooth scroll-snap browsing, graduated width variants (`multi-browse`, `hero`,
 * `uncontained`), and tonal previous/next controls.
 */
export function Md3Carousel({
    items,
    variant = 'multi-browse',
    height = 220,
    showControls = true,
    'aria-label': ariaLabel = 'Carousel',
    sx,
}: Md3CarouselProps) {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    const trackRef = useRef<HTMLDivElement | null>(null);
    const spatialFast =
        theme.md3?.motion.spatial.fast.css ?? MD3_MOTION.spatial.fast.css;

    const scrollByStep = (direction: -1 | 1) => {
        const el = trackRef.current;
        if (!el) return;
        const step = Math.max(200, Math.round(el.clientWidth * 0.65));
        if (typeof el.scrollBy === 'function') {
            el.scrollBy({ left: direction * step, behavior: 'smooth' });
        } else {
            el.scrollLeft += direction * step;
        }
    };

    return (
        <Box
            role="region"
            aria-roledescription="carousel"
            aria-label={ariaLabel}
            className="Md3Carousel-root"
            sx={[
                {
                    position: 'relative',
                    width: '100%',
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
            ]}
        >
            <Box
                ref={trackRef}
                className="Md3Carousel-track"
                sx={{
                    display: 'flex',
                    gap: '8px',
                    overflowX: 'auto',
                    scrollSnapType: 'x mandatory',
                    scrollbarWidth: 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                }}
            >
                {items.map((item, index) => {
                    const width = itemWidthFor(variant, index);
                    const inner = (
                        <>
                            <Box
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                {item.content}
                            </Box>
                            {(item.title || item.subtitle) && (
                                <Box
                                    sx={{
                                        position: 'absolute',
                                        insetInline: 0,
                                        bottom: 0,
                                        padding: '28px 16px 14px',
                                        background: `linear-gradient(transparent, ${alpha('#000000', 0.72)})`,
                                        color: '#ffffff',
                                        textAlign: 'left',
                                    }}
                                >
                                    {item.title && (
                                        <Typography
                                            variant="subtitle1"
                                            sx={{
                                                fontWeight: 600,
                                                color: '#ffffff',
                                                lineHeight: 1.25,
                                            }}
                                            noWrap
                                        >
                                            {item.title}
                                        </Typography>
                                    )}
                                    {item.subtitle && (
                                        <Typography
                                            variant="caption"
                                            sx={{
                                                color: alpha('#ffffff', 0.85),
                                                display: 'block',
                                            }}
                                            noWrap
                                        >
                                            {item.subtitle}
                                        </Typography>
                                    )}
                                </Box>
                            )}
                        </>
                    );

                    const cardSx = {
                        position: 'relative',
                        flex: `0 0 ${width}`,
                        minWidth: variant === 'uncontained' ? 240 : 120,
                        height,
                        borderRadius: `${MD3_SHAPE.extraLarge}px`,
                        overflow: 'hidden',
                        scrollSnapAlign: 'start',
                        backgroundColor:
                            colors?.surfaceContainerHigh ??
                            theme.palette.background.paper,
                        transition: `transform ${spatialFast}`,
                    };

                    if (item.onClick) {
                        return (
                            <ButtonBase
                                key={item.id}
                                onClick={item.onClick}
                                aria-label={
                                    item.ariaLabel ??
                                    (typeof item.title === 'string'
                                        ? item.title
                                        : undefined)
                                }
                                sx={{
                                    ...cardSx,
                                    display: 'block',
                                    '&:active': {
                                        transform: 'scale(0.985)',
                                    },
                                }}
                            >
                                {inner}
                            </ButtonBase>
                        );
                    }

                    return (
                        <Box key={item.id} sx={cardSx}>
                            {inner}
                        </Box>
                    );
                })}
            </Box>

            {showControls && items.length > 1 && (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: 1,
                        mt: 1.5,
                    }}
                >
                    <Md3IconButton
                        variant="tonal"
                        size="small"
                        aria-label="Previous items"
                        onClick={() => scrollByStep(-1)}
                    >
                        <ChevronLeftSvg />
                    </Md3IconButton>
                    <Md3IconButton
                        variant="tonal"
                        size="small"
                        aria-label="Next items"
                        onClick={() => scrollByStep(1)}
                    >
                        <ChevronRightSvg />
                    </Md3IconButton>
                </Box>
            )}
        </Box>
    );
}

export default Md3Carousel;
