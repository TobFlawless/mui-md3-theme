import ArchiveIcon from '@mui/icons-material/Archive';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import ExploreIcon from '@mui/icons-material/Explore';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import HomeIcon from '@mui/icons-material/Home';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PersonIcon from '@mui/icons-material/Person';
import SecurityIcon from '@mui/icons-material/Security';
import ShareIcon from '@mui/icons-material/Share';
import TuneIcon from '@mui/icons-material/Tune';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
    Md3Carousel,
    Md3DockedToolbar,
    Md3FloatingToolbar,
    Md3IconButton,
    Md3ResponsiveSheet,
    Md3SegmentedList,
    Md3SegmentedListItem,
    Md3SideSheet,
    type Md3CarouselVariant,
    type Md3ResponsiveSheetMode,
} from '../index.js';

function SheetsAndContainersShowcase() {
    const [sheetOpen, setSheetOpen] = useState(false);
    const [sheetMode, setSheetMode] =
        useState<Md3ResponsiveSheetMode>('responsive');
    const [modalSideOpen, setModalSideOpen] = useState(false);
    const [standardSideOpen, setStandardSideOpen] = useState(true);
    const [selectedSetting, setSelectedSetting] = useState('notifications');
    const [bookmarked, setBookmarked] = useState(true);
    const [carouselVariant, setCarouselVariant] =
        useState<Md3CarouselVariant>('multi-browse');
    const [bottomNav, setBottomNav] = useState(0);

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="Md3ResponsiveSheet (Adaptive Dialog / Bottom Sheet)"
                    subheader="Renders an MD3 Dialog on desktop and a swipeable MD3 Bottom Sheet with drag handle on phones (or force either mode below)."
                />
                <CardContent>
                    <Stack
                        direction="row"
                        spacing={1.5}
                        useFlexGap
                        sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                    >
                        <Button
                            variant="contained"
                            onClick={() => {
                                setSheetMode('responsive');
                                setSheetOpen(true);
                            }}
                        >
                            Open Responsive
                        </Button>
                        <Button
                            variant="tonal"
                            onClick={() => {
                                setSheetMode('sheet');
                                setSheetOpen(true);
                            }}
                        >
                            Preview Bottom Sheet
                        </Button>
                        <Button
                            variant="outlined"
                            onClick={() => {
                                setSheetMode('dialog');
                                setSheetOpen(true);
                            }}
                        >
                            Preview Desktop Dialog
                        </Button>
                    </Stack>

                    <Md3ResponsiveSheet
                        open={sheetOpen}
                        onClose={() => setSheetOpen(false)}
                        mode={sheetMode}
                        icon={<InfoOutlinedIcon />}
                        title="MD3 Responsive Sheet"
                        actions={
                            <>
                                <Button onClick={() => setSheetOpen(false)}>
                                    Cancel
                                </Button>
                                <Button
                                    variant="contained"
                                    onClick={() => setSheetOpen(false)}
                                >
                                    Apply
                                </Button>
                            </>
                        }
                    >
                        <Typography variant="body2" color="text.secondary">
                            Uses MD3 28dp extra-large corner radii, a 32×4dp
                            drag handle on mobile, MD3 scrim backdrop, and
                            spatial spring transitions in both light and dark
                            mode.
                        </Typography>
                    </Md3ResponsiveSheet>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Md3SideSheet (Standard & Modal)"
                    subheader="Inline standard inspector panel and modal overlay drawer with MD3 16dp leading corners."
                />
                <CardContent>
                    <Stack spacing={2}>
                        <Stack direction="row" spacing={1.5}>
                            <Button
                                variant="tonal"
                                onClick={() => setStandardSideOpen((v) => !v)}
                            >
                                {standardSideOpen
                                    ? 'Hide Standard Side Sheet'
                                    : 'Show Standard Side Sheet'}
                            </Button>
                            <Button
                                variant="contained"
                                onClick={() => setModalSideOpen(true)}
                            >
                                Open Modal Side Sheet
                            </Button>
                        </Stack>

                        <Box
                            sx={{
                                display: 'flex',
                                minHeight: 240,
                                borderRadius: 3,
                                overflow: 'hidden',
                                border: 1,
                                borderColor: 'divider',
                                bgcolor: 'background.default',
                            }}
                        >
                            <Box sx={{ flex: 1, p: 3 }}>
                                <Typography variant="subtitle1" sx={{ mb: 1 }}>
                                    Workspace Content
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    The standard side sheet sits inline beside
                                    the content without a backdrop scrim.
                                </Typography>
                            </Box>
                            <Md3SideSheet
                                open={standardSideOpen}
                                variant="standard"
                                title="Filters"
                                width={280}
                                onClose={() => setStandardSideOpen(false)}
                                actions={
                                    <Button
                                        size="small"
                                        variant="contained"
                                        onClick={() =>
                                            setStandardSideOpen(false)
                                        }
                                    >
                                        Done
                                    </Button>
                                }
                            >
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Refine visible records by status, date
                                    range, or owner.
                                </Typography>
                            </Md3SideSheet>
                        </Box>

                        <Md3SideSheet
                            open={modalSideOpen}
                            variant="modal"
                            title="Event Details"
                            onClose={() => setModalSideOpen(false)}
                            actions={
                                <>
                                    <Button
                                        onClick={() => setModalSideOpen(false)}
                                    >
                                        Close
                                    </Button>
                                    <Button
                                        variant="contained"
                                        onClick={() => setModalSideOpen(false)}
                                    >
                                        Save
                                    </Button>
                                </>
                            }
                        >
                            <Typography variant="body2" color="text.secondary">
                                Modal side sheets use surfaceContainer with 16dp
                                leading corners and an MD3 scrim.
                            </Typography>
                        </Md3SideSheet>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Md3FloatingToolbar"
                    subheader="Standard surface and vibrant primary-container pill toolbars with an optional companion FAB."
                />
                <CardContent>
                    <Stack
                        direction="row"
                        spacing={3}
                        useFlexGap
                        sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                    >
                        <Md3FloatingToolbar
                            variant="standard"
                            aria-label="Formatting"
                            fab={
                                <Fab color="primary" aria-label="Edit">
                                    <EditIcon />
                                </Fab>
                            }
                        >
                            <Md3IconButton aria-label="Bold">
                                <FormatBoldIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Italic">
                                <FormatItalicIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Underline">
                                <FormatUnderlinedIcon />
                            </Md3IconButton>
                            <Md3IconButton
                                variant="tonal"
                                selected={bookmarked}
                                selectedIcon={<BookmarkIcon />}
                                aria-label="Bookmark"
                                onClick={() => setBookmarked((v) => !v)}
                            >
                                <BookmarkBorderIcon />
                            </Md3IconButton>
                        </Md3FloatingToolbar>

                        <Md3FloatingToolbar
                            variant="vibrant"
                            aria-label="Selection actions"
                        >
                            <Md3IconButton aria-label="Share">
                                <ShareIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Download">
                                <DownloadIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Archive">
                                <ArchiveIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Delete">
                                <DeleteIcon />
                            </Md3IconButton>
                        </Md3FloatingToolbar>
                    </Stack>

                    <Box
                        sx={{
                            mt: 3,
                            borderRadius: 3,
                            overflow: 'hidden',
                            border: 1,
                            borderColor: 'divider',
                        }}
                    >
                        <Box sx={{ p: 2, bgcolor: 'background.default' }}>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Md3DockedToolbar (full-width 64dp bottom bar
                                with companion FAB)
                            </Typography>
                        </Box>
                        <Md3DockedToolbar
                            aria-label="Docked actions"
                            fab={
                                <Fab
                                    color="primary"
                                    size="medium"
                                    aria-label="Edit"
                                >
                                    <EditIcon />
                                </Fab>
                            }
                        >
                            <Md3IconButton aria-label="Share">
                                <ShareIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Download">
                                <DownloadIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Archive">
                                <ArchiveIcon />
                            </Md3IconButton>
                            <Md3IconButton aria-label="Delete">
                                <DeleteIcon />
                            </Md3IconButton>
                        </Md3DockedToolbar>
                    </Box>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Md3SegmentedList"
                    subheader="M3 Expressive stacked rounded items with 2dp gaps and full 16dp corner morphing on selection."
                />
                <CardContent>
                    <Md3SegmentedList aria-label="Account settings">
                        <Md3SegmentedListItem
                            leading={<NotificationsIcon />}
                            headline="Notifications"
                            supportingText="Push notifications and weekly digests"
                            selected={selectedSetting === 'notifications'}
                            onClick={() => setSelectedSetting('notifications')}
                            trailing={<Switch defaultChecked size="small" />}
                        />
                        <Md3SegmentedListItem
                            leading={<SecurityIcon />}
                            headline="Security & Passkeys"
                            supportingText="Two-factor authentication and active sessions"
                            selected={selectedSetting === 'security'}
                            onClick={() => setSelectedSetting('security')}
                        />
                        <Md3SegmentedListItem
                            leading={<TuneIcon />}
                            headline="Appearance & Density"
                            supportingText="Dynamic seed colors, dark mode, and spacing"
                            selected={selectedSetting === 'appearance'}
                            onClick={() => setSelectedSetting('appearance')}
                        />
                    </Md3SegmentedList>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Md3Carousel"
                    subheader="Graduated M3 Expressive carousel with 28dp rounded containers."
                />
                <CardContent>
                    <Stack spacing={2}>
                        <ToggleButtonGroup
                            size="small"
                            exclusive
                            value={carouselVariant}
                            onChange={(_e, next: Md3CarouselVariant | null) => {
                                if (next) setCarouselVariant(next);
                            }}
                        >
                            <ToggleButton value="multi-browse">
                                Multi-browse
                            </ToggleButton>
                            <ToggleButton value="hero">Hero</ToggleButton>
                            <ToggleButton value="uncontained">
                                Uncontained
                            </ToggleButton>
                        </ToggleButtonGroup>

                        <Md3Carousel
                            variant={carouselVariant}
                            items={[
                                {
                                    id: '1',
                                    title: 'Expressive Shapes',
                                    subtitle: 'Adaptive corner morphing',
                                    content: (
                                        <Box
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                background:
                                                    'linear-gradient(135deg, #093a80 0%, #3b82f6 100%)',
                                            }}
                                        />
                                    ),
                                    onClick: () => {},
                                },
                                {
                                    id: '2',
                                    title: 'Design Tokens',
                                    subtitle: 'HCT dynamic color roles',
                                    content: (
                                        <Box
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                background:
                                                    'linear-gradient(135deg, #006874 0%, #26a69a 100%)',
                                            }}
                                        />
                                    ),
                                    onClick: () => {},
                                },
                                {
                                    id: '3',
                                    title: 'Motion Springs',
                                    subtitle: 'Spatial & effects physics',
                                    content: (
                                        <Box
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                background:
                                                    'linear-gradient(135deg, #6750a4 0%, #a78bfa 100%)',
                                            }}
                                        />
                                    ),
                                    onClick: () => {},
                                },
                                {
                                    id: '4',
                                    title: 'Navigation Rail',
                                    subtitle: 'Collapsed & expanded',
                                    content: (
                                        <Box
                                            sx={{
                                                width: '100%',
                                                height: '100%',
                                                background:
                                                    'linear-gradient(135deg, #b33b15 0%, #f59e0b 100%)',
                                            }}
                                        />
                                    ),
                                    onClick: () => {},
                                },
                            ]}
                        />
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="MD3 Navigation Bar (BottomNavigation)"
                    subheader="Mobile counterpart to Md3NavigationRail with 64×32dp active pill indicator."
                />
                <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                    <BottomNavigation
                        showLabels
                        value={bottomNav}
                        onChange={(_e, next: number) => setBottomNav(next)}
                    >
                        <BottomNavigationAction
                            label="Home"
                            icon={<HomeIcon />}
                        />
                        <BottomNavigationAction
                            label="Explore"
                            icon={<ExploreIcon />}
                        />
                        <BottomNavigationAction
                            label="Profile"
                            icon={<PersonIcon />}
                        />
                    </BottomNavigation>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta = {
    title: 'Components/Sheets, Toolbars & Lists',
    component: SheetsAndContainersShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'M3 Expressive containment and chrome components: `Md3ResponsiveSheet` (adaptive Dialog <-> swipeable Bottom Sheet), `Md3SideSheet`, `Md3FloatingToolbar`, `Md3DockedToolbar`, `Md3SegmentedList`, `Md3Carousel`, and `BottomNavigation`.',
            },
        },
    },
};

export default meta;
type Story = StoryObj;

export const Showcase: Story = {};
