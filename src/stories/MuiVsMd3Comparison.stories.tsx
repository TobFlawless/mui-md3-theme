import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HomeIcon from '@mui/icons-material/Home';
import MailIcon from '@mui/icons-material/Mail';
import SaveIcon from '@mui/icons-material/Save';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Alert from '@mui/material/Alert';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, useTheme } from '@mui/material/styles';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import {
    TSS_DEFAULT_SECONDARY,
    TSS_DEFAULT_SEED,
    createMd3Theme,
} from '../index.js';

function SampleMuiSurface({
    heading,
    subtitle,
    isMd3,
}: {
    heading: string;
    subtitle: string;
    isMd3: boolean;
}) {
    const theme = useTheme();
    const [tab, setTab] = useState(0);
    const [checked, setChecked] = useState(true);
    const [slider, setSlider] = useState(60);

    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2.5,
                height: '100%',
                bgcolor:
                    theme.md3?.colors.surface ??
                    theme.palette.background.default,
                color:
                    theme.md3?.colors.onSurface ?? theme.palette.text.primary,
            }}
        >
            <Stack spacing={2.5}>
                <Box>
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: 'center' }}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {heading}
                        </Typography>
                        <Chip
                            size="small"
                            label={isMd3 ? 'MD3' : 'Stock MUI'}
                            color={isMd3 ? 'primary' : 'default'}
                        />
                    </Stack>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 0.25 }}
                    >
                        {subtitle}
                    </Typography>
                </Box>

                <AppBar position="static" sx={{ borderRadius: 1.5 }}>
                    <Toolbar variant="dense">
                        <HomeIcon sx={{ mr: 1 }} />
                        <Typography variant="subtitle1" sx={{ flexGrow: 1 }}>
                            AppBar
                        </Typography>
                        <Badge badgeContent={4} color="error">
                            <MailIcon />
                        </Badge>
                    </Toolbar>
                </AppBar>

                <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                >
                    <Button variant="contained" startIcon={<SaveIcon />}>
                        Contained
                    </Button>
                    <Button variant="outlined">Outlined</Button>
                    <Button variant="text">Text</Button>
                    {isMd3 && (
                        <Button variant="tonal" color="secondary">
                            Tonal
                        </Button>
                    )}
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Outlined input"
                        defaultValue="Material Design"
                    />
                    <TextField
                        fullWidth
                        size="small"
                        variant="filled"
                        label="Filled input"
                        defaultValue="Dynamic color"
                    />
                </Stack>

                <Stack
                    direction="row"
                    spacing={2}
                    useFlexGap
                    sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                >
                    <FormControlLabel
                        control={
                            <Switch
                                checked={checked}
                                onChange={(_, v) => setChecked(v)}
                            />
                        }
                        label="Switch"
                    />
                    <FormControlLabel
                        control={<Checkbox defaultChecked />}
                        label="Checkbox"
                    />
                    <RadioGroup row defaultValue="a">
                        <FormControlLabel
                            value="a"
                            control={<Radio />}
                            label="A"
                        />
                        <FormControlLabel
                            value="b"
                            control={<Radio />}
                            label="B"
                        />
                    </RadioGroup>
                </Stack>

                <Box sx={{ px: 1 }}>
                    <Slider
                        value={slider}
                        onChange={(_, v) =>
                            setSlider(typeof v === 'number' ? v : v[0])
                        }
                        valueLabelDisplay="auto"
                        aria-label={`${heading} slider`}
                    />
                </Box>

                <Stack
                    direction="row"
                    spacing={1}
                    useFlexGap
                    sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                >
                    <Chip label="Primary" color="primary" />
                    <Chip label="Secondary" color="secondary" />
                    <Chip label="Outlined" variant="outlined" />
                    <Avatar
                        sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}
                    >
                        TH
                    </Avatar>
                </Stack>

                <Tabs value={tab} onChange={(_, v: number) => setTab(v)}>
                    <Tab label="Overview" />
                    <Tab label="Tokens" />
                    <Tab label="Specs" />
                </Tabs>

                <Stack spacing={1}>
                    <Alert severity="info">
                        Tonal container surface &amp; accessible contrast.
                    </Alert>
                    <Alert severity="success">
                        Independent semantic status palette.
                    </Alert>
                </Stack>

                <LinearProgress variant="determinate" value={68} />

                <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>Token</TableCell>
                                <TableCell>Role</TableCell>
                                <TableCell align="right">Radius</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>Button</TableCell>
                                <TableCell>Primary</TableCell>
                                <TableCell align="right">
                                    {isMd3 ? 'Pill (24px)' : '4px'}
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Card</TableCell>
                                <TableCell>Surface</TableCell>
                                <TableCell align="right">
                                    {isMd3 ? '12px' : '4px'}
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>

                <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography variant="subtitle2">
                            Accordion Details
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography variant="body2" color="text.secondary">
                            Notice corner radii, surface tinting, focus rings,
                            and typography hierarchy compared side-by-side.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                <Card>
                    <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="subtitle2">
                            Default Card
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Outlined tonal surface in MD3 vs. drop-shadow paper
                            in stock MUI.
                        </Typography>
                    </CardContent>
                </Card>
            </Stack>
        </Paper>
    );
}

function DefaultMuiVsMd3Comparison() {
    const outerTheme = useTheme();
    const mode = outerTheme.palette.mode;
    const primarySeed = outerTheme.md3?.colors.brandPrimary ?? TSS_DEFAULT_SEED;
    const secondarySeed = outerTheme.md3
        ? outerTheme.palette.secondary.main
        : TSS_DEFAULT_SECONDARY;

    const stockMuiTheme = useMemo(
        () =>
            createTheme({
                palette: {
                    mode,
                    primary: { main: primarySeed },
                    secondary: { main: secondarySeed },
                },
            }),
        [mode, primarySeed, secondarySeed],
    );

    const md3Theme = useMemo(
        () =>
            createMd3Theme({
                mode,
                primaryColor: primarySeed,
                secondaryColor: secondarySeed,
            }),
        [mode, primarySeed, secondarySeed],
    );

    return (
        <Stack spacing={3}>
            <Box>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Default MUI v9 vs. MD3 Expressive Theme ({mode} mode)
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                >
                    Both panels render the exact same standard MUI components
                    with the same seed colors. You can also toggle{' '}
                    <strong>Style: MD3 Theme / Default MUI</strong> in the top
                    Storybook toolbar on any story in the sidebar.
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid size={{ xs: 12, lg: 6 }}>
                    <ThemeProvider theme={stockMuiTheme}>
                        <SampleMuiSurface
                            heading="Default MUI v9"
                            subtitle="createTheme() — Material Design 2 defaults (4px corners, uppercase buttons, shadows)"
                            isMd3={false}
                        />
                    </ThemeProvider>
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }}>
                    <ThemeProvider theme={md3Theme}>
                        <SampleMuiSurface
                            heading="MD3 Theme"
                            subtitle="createMd3Theme() — HCT tonal surfaces, pill buttons, MD3 switch/slider, M3 Expressive motion"
                            isMd3
                        />
                    </ThemeProvider>
                </Grid>
            </Grid>
        </Stack>
    );
}

const meta: Meta<typeof DefaultMuiVsMd3Comparison> = {
    title: 'Foundations/Default MUI vs. MD3',
    component: DefaultMuiVsMd3Comparison,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Live side-by-side comparison between stock MUI v9 (`createTheme`) and `createMd3Theme` using identical components and seed colors. Switch between Light/Dark mode and Theme presets in the top toolbar to see how HCT tonal surfaces adapt automatically.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof DefaultMuiVsMd3Comparison>;

export const SideBySide: Story = {};
