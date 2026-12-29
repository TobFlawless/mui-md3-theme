import { TSS_DEFAULT_SECONDARY, TSS_DEFAULT_SEED } from '../src/md3Tokens.js';

export interface StorybookThemePreset {
    id: string;
    title: string;
    primaryColor: string;
    secondaryColor?: string;
    description: string;
    group: 'brand' | 'expressive';
}

export const STORYBOOK_THEME_PRESETS: StorybookThemePreset[] = [
    {
        id: 'graphite-indigo',
        title: `Graphite Indigo (${TSS_DEFAULT_SEED})`,
        primaryColor: TSS_DEFAULT_SEED,
        secondaryColor: TSS_DEFAULT_SECONDARY,
        description:
            'Default steel-blue primary paired with a high-contrast cobalt-indigo secondary.',
        group: 'brand',
    },
    {
        id: 'ocean-gold',
        title: 'Ocean & Gold (#093a80)',
        primaryColor: '#093a80',
        secondaryColor: '#e2ba44',
        description: 'Deep navy primary with warm gold secondary accent.',
        group: 'brand',
    },
    {
        id: 'emerald-teal',
        title: 'Emerald Teal (#006874)',
        primaryColor: '#006874',
        description:
            'Classic Material 3 teal seed with auto-derived tonal secondary & tertiary roles.',
        group: 'expressive',
    },
    {
        id: 'berry-gold',
        title: 'Berry & Gold (#d81b60)',
        primaryColor: '#d81b60',
        secondaryColor: '#d4a800',
        description:
            'Vibrant magenta-berry primary paired with a warm gold secondary accent.',
        group: 'expressive',
    },
    {
        id: 'royal-violet',
        title: 'Royal Violet (#6a1b9a)',
        primaryColor: '#6a1b9a',
        secondaryColor: '#d4a800',
        description:
            'Expressive violet primary with golden contrast container accents.',
        group: 'expressive',
    },
    {
        id: 'sunset-coral',
        title: 'Sunset Coral (#e04a2b)',
        primaryColor: '#e04a2b',
        secondaryColor: '#6a1b9a',
        description:
            'Warm coral-orange primary paired with deep violet secondary.',
        group: 'expressive',
    },
];

export const DEFAULT_THEME_PRESET = STORYBOOK_THEME_PRESETS[0];

export function resolveThemePreset(id: unknown): StorybookThemePreset {
    if (typeof id === 'string') {
        const match = STORYBOOK_THEME_PRESETS.find((p) => p.id === id);
        if (match) return match;
    }
    return DEFAULT_THEME_PRESET;
}
