# `@tobflawless/mui-md3-theme`

Material Design 3 & M3 Expressive theme generator, dynamic HCT color roles (Material You), spatial/effects spring motion tokens, and interactive MUI v9 components.

- **Live Interactive Storybook:** https://tobflawless.github.io/mui-md3-theme/
  - Use the top **Style (`MD3 Theme` / `Default MUI`)** toggle on any story—or open **Foundations → Default MUI vs. MD3**—to compare standard MUI v9 side-by-side with this MD3 theme in Light and Dark mode.

> Built primarily for my own React + MUI v9 apps and shared openly in case it helps others. Issues and PRs are welcome, with no guaranteed SLA.

## Highlights

- **Dynamic Material You Color Roles** (`@material/material-color-utilities` `SchemeTonalSpot`, WCAG-accessible 2021 tonal spec) generated from any primary (and optional secondary) hex seed color in both `light` and `dark` mode, with independent semantic `success`, `warning`, and `error` tonal palettes.
- **Full Default MUI v9 Component Theme**: Drop-in `createMd3Theme()` upgrades standard MUI components automatically—pill buttons (`contained`, `tonal`, `elevated`, `outlined`, `text`, `xs`–`xl` 32–96dp scale, delayed loading states), MD3 switches with built-in check/dash icons (`hideIcons` opt-out), 16dp expressive sliders with concentric stop dots, tonal cards (`outlined`, `filled`, `raised`), 28dp dialogs & scrim backdrops, tables & pagination, tabs, drawers, bottom navigation, tooltips, alerts, accordions, snackbars, chips, and `@mui/x-date-pickers` Date & Time Pickers.
- **M3 Expressive Motion Tokens** (`theme.md3.motion.spatial.*` & `effects.*`) with automatic `prefers-reduced-motion` support.
- **Interactive MD3 & M3 Expressive Components**:
  - `Md3ResponsiveSheet` (alias `ResponsiveSheet`): adaptive MD3 Dialog on desktop ↔ swipeable Modal Bottom Sheet with drag handle on mobile.
  - `Md3SideSheet`: standard inline and modal overlay MD3 side sheets.
  - `Md3NavigationRail` (`Md3NavigationRailItem`, `Md3NavigationRailSection`, `useMd3NavigationRail`): 96dp collapsed ↔ 240dp expanded rail with smooth bidirectional pill morphing, standard/modal modes, FAB slot, section headers, and badges.
  - `Md3IconButton`: `standard`, `filled`, `tonal`, and `outlined` icon buttons with round ↔ square toggle morphing.
  - `Md3SplitButton`: primary pill action + connected `2dp`-gap dropdown trigger.
  - `Md3FabMenu`: M3 Expressive FAB menu with staggered spring open/close animations.
  - `Md3FloatingToolbar` & `Md3DockedToolbar`: `standard`/`vibrant` floating pill toolbars and `64dp` docked bottom toolbars with optional companion FAB.
  - `Md3FilterChip`: toggleable MD3 filter chip with `secondaryContainer` selection fill, elevated option, and built-in checkmark.
  - `Md3RichTooltip`: elevated `surfaceContainer` rich tooltip with subhead, supporting text, and interactive actions.
  - `Md3SearchBar`: `56dp` full-pill search bar with optional docked results panel.
  - `Md3SegmentedList` (`Md3SegmentedListItem`): M3 Expressive stacked rounded items with `2dp` gaps and selection corner morphing.
  - `Md3Carousel`: `multi-browse`, `hero`, and `uncontained` snap carousels.
  - `Md3LoadingIndicator`: 60fps spring-eased morphing-shape loading indicator across all 7 M3 Expressive silhouettes.
  - `Md3WavyLinearProgress` & `Md3WavyCircularProgress`: gap-separated traveling wavy progress indicators.
  - `Md3ProgressButton`: pill sweep-fill button (`tonal-to-filled` and `disabled-to-filled` safety delays).
  - `Md3ExpressiveToggleButton`: icon-only unselected → smoothly expanding icon + label on selection.

## Installation

```bash
pnpm add @tobflawless/mui-md3-theme
# or
npm install @tobflawless/mui-md3-theme
```

Peer dependencies: `react >= 19`, `react-dom >= 19`, `@mui/material >= 9`, `@emotion/react >= 11`, `@emotion/styled >= 11`.

## Quick Start

```tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { createMd3Theme } from '@tobflawless/mui-md3-theme';

const theme = createMd3Theme({
    mode: 'light', // or 'dark'
    primaryColor: '#455a64',
    secondaryColor: '#4355b9', // optional — auto-derived in HCT space if omitted
    appBarVariant: 'surface', // or 'brand'
});

export function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {/* your MUI components */}
        </ThemeProvider>
    );
}
```

## Development

```bash
pnpm install
pnpm storybook        # Interactive component showcase on http://localhost:6006
pnpm build-storybook  # Build static Storybook bundle
pnpm test             # Run Vitest unit & component tests
pnpm lint             # ESLint + Prettier check
pnpm build            # Compile dist/ with TypeScript declarations
```

## License

[MIT](./LICENSE)
