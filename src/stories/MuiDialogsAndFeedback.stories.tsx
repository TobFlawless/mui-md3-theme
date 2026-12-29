import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Snackbar from '@mui/material/Snackbar';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

function MuiDialogsAndFeedbackShowcase() {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [snackOpen, setSnackOpen] = useState(false);

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="Alerts (Standard, Filled & Outlined)"
                    subheader="Independent semantic status tonal palettes (info, success, warning, error) preserve meaning across any brand seed color."
                />
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Stack spacing={1.25}>
                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                >
                                    Standard (MD3 Tonal Containers)
                                </Typography>
                                <Alert severity="info">
                                    <AlertTitle>Info</AlertTitle>
                                    Informational notice.
                                </Alert>
                                <Alert severity="success">
                                    <AlertTitle>Success</AlertTitle>
                                    Changes saved cleanly.
                                </Alert>
                                <Alert severity="warning">
                                    <AlertTitle>Warning</AlertTitle>
                                    Check configuration before deploy.
                                </Alert>
                                <Alert severity="error">
                                    <AlertTitle>Error</AlertTitle>
                                    Request could not be completed.
                                </Alert>
                            </Stack>
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <Stack spacing={1.25}>
                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                >
                                    Filled
                                </Typography>
                                <Alert variant="filled" severity="info">
                                    Informational filled alert.
                                </Alert>
                                <Alert variant="filled" severity="success">
                                    Success filled alert.
                                </Alert>
                                <Alert variant="filled" severity="warning">
                                    Warning filled alert.
                                </Alert>
                                <Alert variant="filled" severity="error">
                                    Error filled alert.
                                </Alert>
                            </Stack>
                        </Grid>

                        <Grid size={{ xs: 12, md: 4 }}>
                            <Stack spacing={1.25}>
                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                >
                                    Outlined
                                </Typography>
                                <Alert variant="outlined" severity="info">
                                    Informational outlined alert.
                                </Alert>
                                <Alert variant="outlined" severity="success">
                                    Success outlined alert.
                                </Alert>
                                <Alert variant="outlined" severity="warning">
                                    Warning outlined alert.
                                </Alert>
                                <Alert variant="outlined" severity="error">
                                    Error outlined alert.
                                </Alert>
                            </Stack>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Dialog & Snackbar"
                    subheader="28dp MD3 Dialog surface with 32% scrim Backdrop, plus inverseSurface SnackbarContent."
                />
                <CardContent>
                    <Stack spacing={2.5}>
                        <Stack
                            direction="row"
                            spacing={1.5}
                            useFlexGap
                            sx={{ flexWrap: 'wrap' }}
                        >
                            <Button
                                variant="contained"
                                onClick={() => setDialogOpen(true)}
                            >
                                Open MD3 Dialog
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => setSnackOpen(true)}
                            >
                                Trigger Snackbar
                            </Button>
                        </Stack>

                        <Box sx={{ maxWidth: 420 }}>
                            <SnackbarContent
                                message="Inline SnackbarContent preview (inverseSurface)"
                                action={
                                    <Button color="inherit" size="small">
                                        Undo
                                    </Button>
                                }
                            />
                        </Box>

                        <Dialog
                            open={dialogOpen}
                            onClose={() => setDialogOpen(false)}
                        >
                            <DialogTitle>Publish theme update?</DialogTitle>
                            <DialogContent>
                                <DialogContentText>
                                    MD3 dialogs use 28dp extra-large corners,
                                    surfaceContainerHigh backgrounds, and a 32%
                                    scrim backdrop without heavy drop shadows.
                                </DialogContentText>
                            </DialogContent>
                            <DialogActions>
                                <Button onClick={() => setDialogOpen(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    onClick={() => setDialogOpen(false)}
                                >
                                    Publish
                                </Button>
                            </DialogActions>
                        </Dialog>

                        <Snackbar
                            open={snackOpen}
                            autoHideDuration={3000}
                            onClose={() => setSnackOpen(false)}
                            message="Settings updated"
                            action={
                                <Button
                                    color="inherit"
                                    size="small"
                                    onClick={() => setSnackOpen(false)}
                                >
                                    Dismiss
                                </Button>
                            }
                        />
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Progress Indicators & Skeletons"
                    subheader="Standard MUI LinearProgress (with centered MD3 trailing stop dot), CircularProgress, and Skeleton placeholders."
                />
                <CardContent>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Stack spacing={2}>
                                <Box>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Determinate (4px default)
                                    </Typography>
                                    <LinearProgress
                                        variant="determinate"
                                        value={62}
                                        sx={{ mt: 0.75 }}
                                    />
                                </Box>
                                <Box>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Thick Determinate (8px · concentric stop
                                        dot)
                                    </Typography>
                                    <LinearProgress
                                        variant="determinate"
                                        value={45}
                                        color="secondary"
                                        sx={{ mt: 0.75, height: 8 }}
                                    />
                                </Box>
                                <Box>
                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Indeterminate
                                    </Typography>
                                    <LinearProgress sx={{ mt: 0.75 }} />
                                </Box>
                                <Stack
                                    direction="row"
                                    spacing={2}
                                    sx={{ alignItems: 'center', pt: 0.5 }}
                                >
                                    <CircularProgress size={32} />
                                    <CircularProgress
                                        size={32}
                                        variant="determinate"
                                        value={75}
                                        color="secondary"
                                    />
                                </Stack>
                            </Stack>
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Stack spacing={1.25}>
                                <Stack
                                    direction="row"
                                    spacing={1.5}
                                    sx={{ alignItems: 'center' }}
                                >
                                    <Skeleton
                                        variant="circular"
                                        width={40}
                                        height={40}
                                    />
                                    <Box sx={{ flex: 1 }}>
                                        <Skeleton
                                            variant="text"
                                            width="60%"
                                            height={22}
                                        />
                                        <Skeleton
                                            variant="text"
                                            width="40%"
                                            height={16}
                                        />
                                    </Box>
                                </Stack>
                                <Skeleton variant="rounded" height={88} />
                            </Stack>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta<typeof MuiDialogsAndFeedbackShowcase> = {
    title: 'MUI Components/Dialogs & Feedback',
    component: MuiDialogsAndFeedbackShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Standard MUI feedback and overlay components styled by `createMd3Theme`: `Alert` (all severities & variants), `Dialog` + `Backdrop`, `Snackbar` / `SnackbarContent`, `LinearProgress`, `CircularProgress`, and `Skeleton`.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof MuiDialogsAndFeedbackShowcase>;

export const Overview: Story = {};
