import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { getContrastRatio, useTheme } from '@mui/material/styles';
import type { Meta, StoryObj } from '@storybook/react-vite';

function ColorRolesShowcase() {
    const theme = useTheme();
    const colors = theme.md3?.colors;
    if (!colors) {
        return (
            <Alert severity="info">
                Switch <strong>Style</strong> in the top toolbar back to{' '}
                <strong>MD3 Theme</strong> to inspect dynamic HCT color roles (
                <code>theme.md3.colors</code>).
            </Alert>
        );
    }

    const accents = [
        { label: 'Primary', bg: colors.primary, fg: colors.onPrimary },
        {
            label: 'Primary Container',
            bg: colors.primaryContainer,
            fg: colors.onPrimaryContainer,
        },
        { label: 'Secondary', bg: colors.secondary, fg: colors.onSecondary },
        {
            label: 'Secondary Container',
            bg: colors.secondaryContainer,
            fg: colors.onSecondaryContainer,
        },
        { label: 'Tertiary', bg: colors.tertiary, fg: colors.onTertiary },
        {
            label: 'Tertiary Container',
            bg: colors.tertiaryContainer,
            fg: colors.onTertiaryContainer,
        },
        { label: 'Error', bg: colors.error, fg: colors.onError },
        {
            label: 'Error Container',
            bg: colors.errorContainer,
            fg: colors.onErrorContainer,
        },
        { label: 'Warning', bg: colors.warning, fg: colors.onWarning },
        {
            label: 'Warning Container',
            bg: colors.warningContainer,
            fg: colors.onWarningContainer,
        },
        { label: 'Success', bg: colors.success, fg: colors.onSuccess },
        {
            label: 'Success Container',
            bg: colors.successContainer,
            fg: colors.onSuccessContainer,
        },
    ];

    const surfaces = [
        { label: 'Surface', bg: colors.surface, fg: colors.onSurface },
        {
            label: 'Surface Lowest',
            bg: colors.surfaceContainerLowest,
            fg: colors.onSurface,
        },
        {
            label: 'Surface Low',
            bg: colors.surfaceContainerLow,
            fg: colors.onSurface,
        },
        {
            label: 'Surface Container',
            bg: colors.surfaceContainer,
            fg: colors.onSurface,
        },
        {
            label: 'Surface High',
            bg: colors.surfaceContainerHigh,
            fg: colors.onSurface,
        },
        {
            label: 'Surface Highest',
            bg: colors.surfaceContainerHighest,
            fg: colors.onSurface,
        },
        {
            label: 'Inverse Surface',
            bg: colors.inverseSurface,
            fg: colors.inverseOnSurface,
        },
    ];

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="MD3 Accent & Container Roles"
                    subheader={`Seed: ${colors.brandPrimary} · Mode: ${theme.palette.mode}`}
                />
                <CardContent>
                    <Grid container spacing={1.5}>
                        {accents.map((swatch) => (
                            <Grid
                                key={swatch.label}
                                size={{ xs: 6, sm: 4, md: 3 }}
                            >
                                <Box
                                    sx={{
                                        bgcolor: swatch.bg,
                                        color: swatch.fg,
                                        p: 2,
                                        borderRadius: 2,
                                        border: `1px solid ${colors.outlineVariant}`,
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {swatch.label}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{ opacity: 0.9, display: 'block' }}
                                    >
                                        {swatch.bg} ·{' '}
                                        {getContrastRatio(
                                            swatch.fg,
                                            swatch.bg,
                                        ).toFixed(1)}
                                        :1
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </CardContent>
            </Card>

            <Card>
                <CardHeader title="MD3 Tonal Surface Hierarchy" />
                <CardContent>
                    <Grid container spacing={1.5}>
                        {surfaces.map((swatch) => (
                            <Grid
                                key={swatch.label}
                                size={{ xs: 6, sm: 4, md: 3 }}
                            >
                                <Box
                                    sx={{
                                        bgcolor: swatch.bg,
                                        color: swatch.fg,
                                        p: 2,
                                        borderRadius: 2,
                                        border: `1px solid ${colors.outlineVariant}`,
                                    }}
                                >
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ fontWeight: 600 }}
                                    >
                                        {swatch.label}
                                    </Typography>
                                    <Typography
                                        variant="caption"
                                        sx={{ opacity: 0.85, display: 'block' }}
                                    >
                                        {swatch.bg}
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

const meta: Meta = {
    title: 'Foundations/Color Roles',
    component: ColorRolesShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Displays every Material Design 3 accent, container, status, and surface elevation role generated in HCT color space by `generateMd3ColorRoles`, along with live WCAG contrast ratios.',
            },
        },
    },
};

export default meta;
type Story = StoryObj;

export const PaletteAndSurfaces: Story = {};
