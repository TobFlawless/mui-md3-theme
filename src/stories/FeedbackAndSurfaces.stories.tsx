import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Alert from '@mui/material/Alert';
import AppBar from '@mui/material/AppBar';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
    Md3FilterChip,
    Md3LoadingIndicator,
    Md3RichTooltip,
    Md3WavyCircularProgress,
    Md3WavyLinearProgress,
} from '../index.js';

function FeedbackAndSurfacesShowcase() {
    const [tab, setTab] = useState(0);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [snackOpen, setSnackOpen] = useState(false);
    const [progress, setProgress] = useState(68);
    const [activeFilters, setActiveFilters] = useState<string[]>([
        'upcoming',
        'verified',
    ]);

    const toggleFilter = (key: string) =>
        setActiveFilters((prev) =>
            prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
        );

    return (
        <Stack spacing={3}>
            <AppBar position="static" sx={{ borderRadius: 2 }}>
                <Toolbar>
                    <Typography
                        variant="h6"
                        sx={{ flexGrow: 1, fontWeight: 600 }}
                    >
                        AppBar Chrome (switch Surface / Brand in toolbar)
                    </Typography>
                    <Button color="inherit">Action</Button>
                </Toolbar>
            </AppBar>

            <Card>
                <CardHeader title="Chips, Alerts, Progress & Snackbar" />
                <CardContent>
                    <Stack spacing={2}>
                        <Stack
                            direction="row"
                            spacing={1}
                            useFlexGap
                            sx={{ flexWrap: 'wrap' }}
                        >
                            <Chip label="Default" />
                            <Chip label="Primary" color="primary" />
                            <Chip label="Secondary" color="secondary" />
                            <Chip label="Success" color="success" />
                            <Chip label="Warning" color="warning" />
                            <Chip label="Error" color="error" />
                            <Chip label="Outlined" variant="outlined" />
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Md3FilterChip
                                label="Upcoming"
                                selected={activeFilters.includes('upcoming')}
                                onChange={() => toggleFilter('upcoming')}
                            />
                            <Md3FilterChip
                                label="Verified"
                                selected={activeFilters.includes('verified')}
                                onChange={() => toggleFilter('verified')}
                            />
                            <Md3FilterChip
                                label="Elevated Filter"
                                elevated
                                selected={activeFilters.includes('elevated')}
                                onChange={() => toggleFilter('elevated')}
                            />
                            <Md3RichTooltip
                                subhead="MD3 Rich Tooltip"
                                description="Provides structured context on surfaceContainer with interactive actions."
                                actions={
                                    <Button size="xs" variant="text">
                                        Learn more
                                    </Button>
                                }
                            >
                                <Button size="small" variant="outlined">
                                    Hover for Rich Tooltip
                                </Button>
                            </Md3RichTooltip>
                        </Stack>

                        {(['standard', 'filled', 'outlined'] as const).map(
                            (variant) => (
                                <Grid container spacing={1.5} key={variant}>
                                    {(
                                        [
                                            'info',
                                            'success',
                                            'warning',
                                            'error',
                                        ] as const
                                    ).map((severity) => (
                                        <Grid
                                            key={severity}
                                            size={{ xs: 12, sm: 6 }}
                                        >
                                            <Alert
                                                severity={severity}
                                                variant={variant}
                                                onClose={() => {}}
                                            >
                                                {severity} alert ({variant})
                                            </Alert>
                                        </Grid>
                                    ))}
                                </Grid>
                            ),
                        )}

                        <LinearProgress
                            variant="determinate"
                            value={progress}
                        />

                        <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{ height: 8 }}
                        />

                        <Md3WavyLinearProgress value={progress} />

                        <Md3WavyLinearProgress aria-label="Indeterminate wavy linear progress" />

                        <Box sx={{ maxWidth: 320 }}>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Determinate progress: {progress}%
                            </Typography>
                            <Slider
                                value={progress}
                                min={0}
                                max={100}
                                onChange={(_e, next) =>
                                    setProgress(next as number)
                                }
                                aria-label="Demo progress value"
                            />
                        </Box>

                        <Stack
                            direction="row"
                            spacing={3}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Md3LoadingIndicator />
                            <Md3LoadingIndicator contained />
                            <Md3WavyCircularProgress value={progress} />
                            <Md3WavyCircularProgress aria-label="Indeterminate wavy spinner" />
                            <CircularProgress size={36} />
                            <Badge variant="dot">
                                <NotificationsIcon />
                            </Badge>
                            <Badge badgeContent={14}>
                                <MailIcon />
                            </Badge>
                            <Badge badgeContent={1200} max={999}>
                                <MailIcon />
                            </Badge>
                        </Stack>

                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="subtitle2">
                                            Outlined Card (Default)
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            surfaceContainerLow + outlineVariant
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Card variant="filled">
                                    <CardContent>
                                        <Typography variant="subtitle2">
                                            Filled Card
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            surfaceContainerHighest, borderless
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 4 }}>
                                <Card raised>
                                    <CardContent>
                                        <Typography variant="subtitle2">
                                            Elevated Card
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            surfaceContainerLow + level 1 shadow
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>

                        <Stack direction="row" spacing={1.5}>
                            <Button
                                variant="tonal"
                                onClick={() => setSnackOpen(true)}
                            >
                                Show MD3 Snackbar
                            </Button>
                            <Button
                                variant="contained"
                                onClick={() => setDialogOpen(true)}
                            >
                                Open MD3 Dialog
                            </Button>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader title="Tabs & Expressive Accordions" />
                <CardContent>
                    <Stack spacing={2}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs
                                value={tab}
                                onChange={(_e, next: number) => setTab(next)}
                            >
                                <Tab label="Overview" />
                                <Tab label="Settings" />
                                <Tab label="Audit Log" />
                            </Tabs>
                        </Box>

                        <Box>
                            <Accordion>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                >
                                    <Typography variant="subtitle2">
                                        Expressive Spatial Spring Accordion 1
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Uses M3 spatial spring easing for smooth
                                        expansion, icon rotation, and surface
                                        elevation separation.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                            <Accordion>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreIcon />}
                                >
                                    <Typography variant="subtitle2">
                                        Expressive Spatial Spring Accordion 2
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        Automatically respects{' '}
                                        <code>prefers-reduced-motion</code>.
                                    </Typography>
                                </AccordionDetails>
                            </Accordion>
                        </Box>
                    </Stack>
                </CardContent>
            </Card>

            <Dialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                maxWidth="xs"
                fullWidth
            >
                <DialogTitle>MD3 Dialog</DialogTitle>
                <DialogContent>
                    <Typography variant="body2" color="text.secondary">
                        Rendered on <code>surfaceContainerHigh</code> with 28px
                        extra-large corners.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button
                        variant="contained"
                        onClick={() => setDialogOpen(false)}
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>

            <Snackbar
                open={snackOpen}
                autoHideDuration={4000}
                onClose={() => setSnackOpen(false)}
                message="Settings saved in MD3 Inverse Surface."
                action={
                    <Button
                        size="small"
                        color="inherit"
                        onClick={() => setSnackOpen(false)}
                    >
                        Undo
                    </Button>
                }
            />
        </Stack>
    );
}

const meta: Meta = {
    title: 'Components/Feedback & Surfaces',
    component: FeedbackAndSurfacesShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'MD3 feedback and M3 Expressive loading primitives: `Md3LoadingIndicator` (60fps spring-eased 7-shape polygon morph), `Md3WavyLinearProgress` & `Md3WavyCircularProgress`, `Md3FilterChip`, `Md3RichTooltip`, plus standard MUI `Chip`, `Alert`, `Progress`, `Tabs`, `Accordion`, `Dialog`, and `Snackbar`.',
            },
        },
    },
};

export default meta;
type Story = StoryObj;

export const Showcase: Story = {};
