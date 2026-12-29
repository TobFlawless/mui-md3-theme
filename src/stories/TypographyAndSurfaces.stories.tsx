import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTheme } from '@mui/material/styles';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MD3_SHAPE } from '../index.js';

const TYPOGRAPHY_ROWS = [
    { variant: 'h1' as const, label: 'h1 · Display Large' },
    { variant: 'h2' as const, label: 'h2 · Display Medium' },
    { variant: 'h3' as const, label: 'h3 · Headline Large' },
    { variant: 'h4' as const, label: 'h4 · Headline Medium' },
    { variant: 'h5' as const, label: 'h5 · Headline Small' },
    { variant: 'h6' as const, label: 'h6 · Title Large' },
    { variant: 'subtitle1' as const, label: 'subtitle1 · Title Medium' },
    { variant: 'subtitle2' as const, label: 'subtitle2 · Title Small' },
    {
        variant: 'body1' as const,
        label: 'body1 · Body Large — Default paragraph text for readable long-form copy.',
    },
    {
        variant: 'body2' as const,
        label: 'body2 · Body Medium — Compact body copy for cards, lists, and tables.',
    },
    { variant: 'button' as const, label: 'button · Label Large' },
    { variant: 'caption' as const, label: 'caption · Body Small' },
    { variant: 'overline' as const, label: 'overline · Label Small' },
];

const SHAPE_ENTRIES: Array<{ name: keyof typeof MD3_SHAPE; px: number }> = [
    { name: 'none', px: MD3_SHAPE.none },
    { name: 'extraSmall', px: MD3_SHAPE.extraSmall },
    { name: 'small', px: MD3_SHAPE.small },
    { name: 'medium', px: MD3_SHAPE.medium },
    { name: 'large', px: MD3_SHAPE.large },
    { name: 'extraLarge', px: MD3_SHAPE.extraLarge },
    { name: 'full', px: MD3_SHAPE.full },
];

function TypographyAndSurfacesShowcase() {
    const theme = useTheme();
    const isMd3 = Boolean(theme.md3);

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="Typography Scale"
                    subheader="Standard MUI Typography variants mapped to the MD3 type scale (toggle Style in the toolbar to compare with stock MUI)."
                />
                <CardContent>
                    <Stack divider={<Divider />} spacing={1.5}>
                        {TYPOGRAPHY_ROWS.map((row) => (
                            <Stack
                                key={row.variant}
                                direction={{ xs: 'column', sm: 'row' }}
                                spacing={2}
                                sx={{ alignItems: { sm: 'baseline' } }}
                            >
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{
                                        width: 96,
                                        flexShrink: 0,
                                        fontFamily: 'monospace',
                                    }}
                                >
                                    {row.variant}
                                </Typography>
                                <Typography variant={row.variant}>
                                    {row.label}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Card Variants & Paper Elevations"
                    subheader="MD3 defaults cards to outlined tonal surfaces, supports variant='filled', and raises cards via the raised prop."
                />
                <CardContent>
                    <Stack spacing={3}>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 4 }}>
                                <Card>
                                    <CardHeader
                                        title="Outlined Card (Default)"
                                        subheader="surfaceContainerLowest + outlineVariant"
                                    />
                                    <CardContent>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            Clean hairline border without noisy
                                            drop shadows. Ideal for dashboard
                                            sections and settings.
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button size="small">Details</Button>
                                    </CardActions>
                                </Card>
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <Card
                                    variant={isMd3 ? 'filled' : 'elevation'}
                                    elevation={isMd3 ? 0 : 1}
                                >
                                    <CardHeader
                                        title="Filled Card"
                                        subheader="variant='filled' (surfaceContainerHighest)"
                                    />
                                    <CardContent>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            Tonal surface fill for subtle visual
                                            grouping without borders.
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button size="small">Open</Button>
                                    </CardActions>
                                </Card>
                            </Grid>

                            <Grid size={{ xs: 12, md: 4 }}>
                                <Card raised>
                                    <CardHeader
                                        title="Elevated Card"
                                        subheader="raised prop (surfaceContainerLow + MD3 shadow)"
                                    />
                                    <CardContent>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            Soft tonal elevation with restrained
                                            MD3 shadow depth for interactive
                                            featured cards.
                                        </Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button
                                            size="small"
                                            variant="contained"
                                        >
                                            Action
                                        </Button>
                                    </CardActions>
                                </Card>
                            </Grid>
                        </Grid>

                        <Divider>
                            <Chip label="Paper Elevation Ladder" size="small" />
                        </Divider>

                        <Grid container spacing={2}>
                            {[0, 1, 2, 3, 4].map((elevation) => (
                                <Grid
                                    key={elevation}
                                    size={{ xs: 6, sm: 4, md: 2.4 }}
                                >
                                    <Paper
                                        elevation={elevation}
                                        sx={{ p: 2, textAlign: 'center' }}
                                    >
                                        <Typography
                                            variant="subtitle2"
                                            sx={{ fontWeight: 600 }}
                                        >
                                            elevation={elevation}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            color="text.secondary"
                                        >
                                            Paper surface
                                        </Typography>
                                    </Paper>
                                </Grid>
                            ))}
                        </Grid>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="MD3 Shape Scale (MD3_SHAPE)"
                    subheader="Consistent corner radii across chips (8px), cards (12px), FABs (16px), dialogs/sheets (28px), and pills (full)."
                />
                <CardContent>
                    <Grid container spacing={2}>
                        {SHAPE_ENTRIES.map((entry) => (
                            <Grid
                                key={entry.name}
                                size={{ xs: 6, sm: 4, md: 3 }}
                            >
                                <Box
                                    sx={{
                                        p: 2,
                                        textAlign: 'center',
                                        borderRadius: `${entry.px}px`,
                                        bgcolor:
                                            theme.md3?.colors
                                                .secondaryContainer ??
                                            theme.palette.action.selected,
                                        color:
                                            theme.md3?.colors
                                                .onSecondaryContainer ??
                                            theme.palette.text.primary,
                                        border: '1px solid',
                                        borderColor: 'divider',
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {entry.name}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{ fontFamily: 'monospace' }}
                                    >
                                        {entry.px}px
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta<typeof TypographyAndSurfacesShowcase> = {
    title: 'Foundations/Typography & Surfaces',
    component: TypographyAndSurfacesShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Demonstrates the Material Design 3 typography hierarchy, Card variants (`outlined`, `filled`, `raised`), Paper tonal elevation ladder, Dividers, and `MD3_SHAPE` corner radius tokens.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof TypographyAndSurfacesShowcase>;

export const Overview: Story = {};
