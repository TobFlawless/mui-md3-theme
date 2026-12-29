import AddIcon from '@mui/icons-material/Add';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import GridViewIcon from '@mui/icons-material/GridView';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SaveIcon from '@mui/icons-material/Save';
import ShareIcon from '@mui/icons-material/Share';
import TableRowsIcon from '@mui/icons-material/TableRows';
import ViewListIcon from '@mui/icons-material/ViewList';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import {
    Md3ExpressiveToggleButton,
    Md3FabMenu,
    Md3IconButton,
    Md3ProgressButton,
    Md3SplitButton,
} from '../index.js';

function ButtonsShowcase() {
    const [density, setDensity] = useState('comfortable');
    const [viewMode, setViewMode] = useState('list');
    const [loading, setLoading] = useState(false);
    const [liked, setLiked] = useState(true);
    const [saved, setSaved] = useState(false);

    const [autoRunning, setAutoRunning] = useState(false);
    const [autoProgress, setAutoProgress] = useState(0);

    const [delayRunning, setDelayRunning] = useState(false);
    const [delayProgress, setDelayProgress] = useState(100);

    useEffect(() => {
        if (!autoRunning) return;
        const start = performance.now();
        let rafId = 0;
        const tick = (now: number) => {
            const pct = Math.min(100, ((now - start) / 3000) * 100);
            setAutoProgress(pct);
            if (pct < 100) {
                rafId = requestAnimationFrame(tick);
            } else {
                setAutoRunning(false);
            }
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [autoRunning]);

    useEffect(() => {
        if (!delayRunning) return;
        const start = performance.now();
        let rafId = 0;
        const tick = (now: number) => {
            const pct = Math.min(100, ((now - start) / 2500) * 100);
            setDelayProgress(pct);
            if (pct < 100) {
                rafId = requestAnimationFrame(tick);
            } else {
                setDelayRunning(false);
            }
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [delayRunning]);

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="MD3 Buttons, FABs & Connected Button Groups"
                    subheader="Press & hold buttons to see the M3 Expressive spatial shape morph."
                />
                <CardContent>
                    <Stack spacing={2.5}>
                        <Stack
                            direction="row"
                            spacing={1.5}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Button
                                variant="contained"
                                startIcon={<SaveIcon />}
                            >
                                Filled
                            </Button>
                            <Button variant="tonal" color="secondary">
                                Tonal
                            </Button>
                            <Button variant="tonal" color="primary">
                                Tonal Primary
                            </Button>
                            <Button variant="tonal" color="error">
                                Tonal Error
                            </Button>
                            <Button variant="elevated">Elevated</Button>
                            <Button variant="outlined">Outlined</Button>
                            <Button variant="text">Text</Button>
                            <Button variant="contained" disabled>
                                Disabled
                            </Button>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Button variant="tonal" size="xs">
                                XS (32dp)
                            </Button>
                            <Button variant="tonal" size="small">
                                Small (36dp)
                            </Button>
                            <Button variant="tonal" size="medium">
                                Medium (40dp)
                            </Button>
                            <Button variant="tonal" size="large">
                                Large (56dp)
                            </Button>
                            <Button variant="contained" size="xl">
                                XL (96dp)
                            </Button>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={2}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Fab size="medium" aria-label="Surface FAB">
                                <AddIcon />
                            </Fab>
                            <Fab
                                color="primary"
                                size="medium"
                                aria-label="Primary FAB"
                            >
                                <AddIcon />
                            </Fab>
                            <Fab
                                color="secondary"
                                size="medium"
                                aria-label="Secondary FAB"
                            >
                                <EditIcon />
                            </Fab>
                            <Fab
                                color="primary"
                                variant="extended"
                                size="medium"
                            >
                                <AddIcon sx={{ mr: 1 }} />
                                Extended FAB
                            </Fab>
                        </Stack>

                        <Divider />

                        <Stack spacing={1.5}>
                            <Typography variant="subtitle2">
                                M3 Expressive Icon Buttons & Split Buttons
                            </Typography>
                            <Stack
                                direction="row"
                                spacing={1.5}
                                useFlexGap
                                sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                            >
                                <Md3IconButton
                                    variant="standard"
                                    selected={liked}
                                    selectedIcon={<FavoriteIcon />}
                                    aria-label="Standard toggle"
                                    onClick={() => setLiked((v) => !v)}
                                >
                                    <FavoriteBorderIcon />
                                </Md3IconButton>
                                <Md3IconButton
                                    variant="filled"
                                    selected={liked}
                                    selectedIcon={<FavoriteIcon />}
                                    aria-label="Filled toggle"
                                    onClick={() => setLiked((v) => !v)}
                                >
                                    <FavoriteBorderIcon />
                                </Md3IconButton>
                                <Md3IconButton
                                    variant="tonal"
                                    selected={saved}
                                    selectedIcon={<BookmarkIcon />}
                                    aria-label="Tonal toggle"
                                    onClick={() => setSaved((v) => !v)}
                                >
                                    <BookmarkBorderIcon />
                                </Md3IconButton>
                                <Md3IconButton
                                    variant="outlined"
                                    selected={saved}
                                    selectedIcon={<BookmarkIcon />}
                                    aria-label="Outlined toggle"
                                    onClick={() => setSaved((v) => !v)}
                                >
                                    <BookmarkBorderIcon />
                                </Md3IconButton>

                                <Md3SplitButton
                                    label="Save"
                                    startIcon={<SaveIcon />}
                                    onClick={() => {}}
                                    actions={[
                                        {
                                            id: 'draft',
                                            label: 'Save as draft',
                                            icon: <EditIcon fontSize="small" />,
                                            onClick: () => {},
                                        },
                                        {
                                            id: 'export',
                                            label: 'Export PDF',
                                            icon: (
                                                <DownloadIcon fontSize="small" />
                                            ),
                                            onClick: () => {},
                                        },
                                    ]}
                                />

                                <Md3SplitButton
                                    variant="tonal"
                                    label="Share"
                                    startIcon={<ShareIcon />}
                                    onClick={() => {}}
                                    actions={[
                                        {
                                            id: 'copy',
                                            label: 'Copy invite link',
                                            onClick: () => {},
                                        },
                                        {
                                            id: 'email',
                                            label: 'Send by email',
                                            onClick: () => {},
                                        },
                                    ]}
                                />
                            </Stack>
                        </Stack>

                        <Divider />

                        <Stack spacing={1.5}>
                            <Typography variant="subtitle2">
                                M3 Expressive FAB Menu
                            </Typography>
                            <Box
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'flex-end',
                                    alignItems: 'flex-end',
                                    minHeight: 230,
                                    p: 2,
                                    borderRadius: 3,
                                    bgcolor: 'background.default',
                                    border: 1,
                                    borderColor: 'divider',
                                }}
                            >
                                <Md3FabMenu
                                    items={[
                                        {
                                            id: 'edit',
                                            label: 'New message',
                                            icon: <EditIcon />,
                                            onClick: () => {},
                                        },
                                        {
                                            id: 'share',
                                            label: 'Share link',
                                            icon: <ShareIcon />,
                                            onClick: () => {},
                                        },
                                        {
                                            id: 'download',
                                            label: 'Export CSV',
                                            icon: <DownloadIcon />,
                                            onClick: () => {},
                                        },
                                    ]}
                                />
                            </Box>
                        </Stack>

                        <Divider />

                        <Stack spacing={1.5}>
                            <Typography variant="subtitle2">
                                Connected & Expressive Button Groups
                            </Typography>
                            <Stack
                                direction="row"
                                spacing={2}
                                useFlexGap
                                sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                            >
                                <ToggleButtonGroup
                                    value={density}
                                    exclusive
                                    size="small"
                                    onChange={(_e, next: string | null) => {
                                        if (next) setDensity(next);
                                    }}
                                >
                                    <ToggleButton value="compact">
                                        Compact
                                    </ToggleButton>
                                    <ToggleButton value="comfortable">
                                        Standard
                                    </ToggleButton>
                                    <ToggleButton value="spacious">
                                        Spacious
                                    </ToggleButton>
                                </ToggleButtonGroup>

                                <ToggleButtonGroup
                                    value={viewMode}
                                    exclusive
                                    size="small"
                                    onChange={(_e, next: string | null) => {
                                        if (next) setViewMode(next);
                                    }}
                                >
                                    <Md3ExpressiveToggleButton
                                        value="list"
                                        icon={<ViewListIcon fontSize="small" />}
                                        label="List"
                                    />
                                    <Md3ExpressiveToggleButton
                                        value="cards"
                                        icon={<GridViewIcon fontSize="small" />}
                                        label="Cards"
                                    />
                                    <Md3ExpressiveToggleButton
                                        value="table"
                                        icon={
                                            <TableRowsIcon fontSize="small" />
                                        }
                                        label="Table"
                                    />
                                </ToggleButtonGroup>
                            </Stack>
                        </Stack>

                        <Divider />

                        <Stack spacing={1.5}>
                            <Typography variant="subtitle2">
                                Progress & Loading Buttons
                            </Typography>
                            <Stack
                                direction="row"
                                spacing={1.5}
                                useFlexGap
                                sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                            >
                                <Md3ProgressButton
                                    progress={autoRunning ? autoProgress : 0}
                                    progressMode="tonal-to-filled"
                                    startIcon={<PlayArrowIcon />}
                                    onClick={() => {
                                        if (autoRunning) {
                                            setAutoRunning(false);
                                            setAutoProgress(100);
                                        } else {
                                            setAutoProgress(0);
                                            setAutoRunning(true);
                                        }
                                    }}
                                >
                                    {autoRunning
                                        ? 'Auto-confirming…'
                                        : 'Tonal → Filled'}
                                </Md3ProgressButton>

                                <Md3ProgressButton
                                    progress={delayProgress}
                                    progressMode="disabled-to-filled"
                                    color="error"
                                    disabled={delayProgress < 100}
                                    startIcon={<DeleteIcon />}
                                    onClick={() => {
                                        setDelayProgress(0);
                                        setDelayRunning(true);
                                    }}
                                >
                                    Disabled → Filled
                                </Md3ProgressButton>

                                <Button
                                    variant="contained"
                                    loading={loading}
                                    onClick={() => setLoading((v) => !v)}
                                >
                                    Toggle Loading
                                </Button>
                                <Button
                                    variant="tonal"
                                    loading={loading}
                                    onClick={() => setLoading((v) => !v)}
                                >
                                    Tonal Loading
                                </Button>
                            </Stack>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta = {
    title: 'Components/Buttons & Groups',
    component: ButtonsShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'MD3 & M3 Expressive buttons (`contained`, `tonal`, `elevated`, `outlined`, `text`), full 5-step height scale (`xs` 32dp to `xl` 96dp), `Fab`, `Md3IconButton`, `Md3SplitButton`, `Md3FabMenu`, `ToggleButtonGroup` / `Md3ExpressiveToggleButton`, `Md3ProgressButton`, and delayed loading states.',
            },
        },
    },
};

export default meta;
type Story = StoryObj;

export const AllButtonVariants: Story = {};
