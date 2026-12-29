import ArchiveIcon from '@mui/icons-material/Archive';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import EditIcon from '@mui/icons-material/Edit';
import InboxIcon from '@mui/icons-material/Inbox';
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined';
import LabelIcon from '@mui/icons-material/Label';
import LabelOutlinedIcon from '@mui/icons-material/LabelOutlined';
import SendIcon from '@mui/icons-material/Send';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import SettingsIcon from '@mui/icons-material/Settings';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import StarIcon from '@mui/icons-material/Star';
import StarOutlinedIcon from '@mui/icons-material/StarOutlined';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
    Md3NavigationRail,
    Md3NavigationRailItem,
    Md3NavigationRailSection,
    type Md3NavigationRailAlignment,
    type Md3NavigationRailLabelVisibility,
    type Md3NavigationRailVariant,
} from '../index.js';

const DESTINATION_DESCRIPTIONS: Record<string, string> = {
    inbox: 'Primary messages and triage queue.',
    starred: 'Pinned threads marked for follow-up.',
    sent: 'Delivered outbound messages.',
    archive: 'Archived conversations kept out of the inbox.',
    labels: 'Custom workspace categories and filters.',
    settings: 'Account and notification preferences.',
};

function NavigationRailShowcase() {
    const [active, setActive] = useState('inbox');
    const [variant, setVariant] =
        useState<Md3NavigationRailVariant>('standard');
    const [labelVisibility, setLabelVisibility] =
        useState<Md3NavigationRailLabelVisibility>('always');
    const [alignment, setAlignment] =
        useState<Md3NavigationRailAlignment>('top');

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="M3 Expressive Navigation Rail"
                    subheader="Click the top menu icon to fluidly morph between the 96dp collapsed rail and 240dp expanded rail."
                />
                <CardContent>
                    <Stack spacing={2.5}>
                        <Stack
                            direction="row"
                            spacing={2}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Stack spacing={0.5}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Variant
                                </Typography>
                                <ToggleButtonGroup
                                    size="small"
                                    exclusive
                                    value={variant}
                                    onChange={(
                                        _e,
                                        next: Md3NavigationRailVariant | null,
                                    ) => {
                                        if (next) setVariant(next);
                                    }}
                                >
                                    <ToggleButton value="standard">
                                        Standard
                                    </ToggleButton>
                                    <ToggleButton value="modal">
                                        Modal Overlay
                                    </ToggleButton>
                                </ToggleButtonGroup>
                            </Stack>

                            <Stack spacing={0.5}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Collapsed Labels
                                </Typography>
                                <ToggleButtonGroup
                                    size="small"
                                    exclusive
                                    value={labelVisibility}
                                    onChange={(
                                        _e,
                                        next: Md3NavigationRailLabelVisibility | null,
                                    ) => {
                                        if (next) setLabelVisibility(next);
                                    }}
                                >
                                    <ToggleButton value="always">
                                        Always
                                    </ToggleButton>
                                    <ToggleButton value="selected">
                                        Selected
                                    </ToggleButton>
                                    <ToggleButton value="none">
                                        None (Tooltip)
                                    </ToggleButton>
                                </ToggleButtonGroup>
                            </Stack>

                            <Stack spacing={0.5}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Collapsed Alignment
                                </Typography>
                                <ToggleButtonGroup
                                    size="small"
                                    exclusive
                                    value={alignment}
                                    onChange={(
                                        _e,
                                        next: Md3NavigationRailAlignment | null,
                                    ) => {
                                        if (next) setAlignment(next);
                                    }}
                                >
                                    <ToggleButton value="top">Top</ToggleButton>
                                    <ToggleButton value="center">
                                        Center
                                    </ToggleButton>
                                    <ToggleButton value="bottom">
                                        Bottom
                                    </ToggleButton>
                                </ToggleButtonGroup>
                            </Stack>
                        </Stack>

                        <Box
                            sx={{
                                position: 'relative',
                                display: 'flex',
                                minHeight: 620,
                                borderRadius: 3,
                                overflow: 'hidden',
                                border: 1,
                                borderColor: 'divider',
                                bgcolor: 'background.default',
                            }}
                        >
                            <Md3NavigationRail
                                value={active}
                                onChange={(_e, next) => setActive(next)}
                                variant={variant}
                                modalPosition="absolute"
                                showMenuButton
                                alignment={alignment}
                                labelVisibility={labelVisibility}
                                fab={({ expanded }) => (
                                    <Fab
                                        color="primary"
                                        size="medium"
                                        variant={
                                            expanded ? 'extended' : 'circular'
                                        }
                                        aria-label="Compose"
                                    >
                                        <EditIcon
                                            sx={
                                                expanded ? { mr: 1 } : undefined
                                            }
                                        />
                                        {expanded && 'Compose'}
                                    </Fab>
                                )}
                                footer={
                                    <Md3NavigationRailItem
                                        value="settings"
                                        icon={<SettingsOutlinedIcon />}
                                        selectedIcon={<SettingsIcon />}
                                        label="Settings"
                                    />
                                }
                            >
                                <Md3NavigationRailItem
                                    value="inbox"
                                    icon={<InboxOutlinedIcon />}
                                    selectedIcon={<InboxIcon />}
                                    label="Inbox"
                                    badge={14}
                                />
                                <Md3NavigationRailItem
                                    value="starred"
                                    icon={<StarOutlinedIcon />}
                                    selectedIcon={<StarIcon />}
                                    label="Starred"
                                    badge={true}
                                />
                                <Md3NavigationRailItem
                                    value="sent"
                                    icon={<SendOutlinedIcon />}
                                    selectedIcon={<SendIcon />}
                                    label="Sent"
                                />
                                <Md3NavigationRailSection title="Organize">
                                    <Md3NavigationRailItem
                                        value="archive"
                                        icon={<ArchiveOutlinedIcon />}
                                        selectedIcon={<ArchiveIcon />}
                                        label="Archive"
                                        badge={1240}
                                    />
                                    <Md3NavigationRailItem
                                        value="labels"
                                        icon={<LabelOutlinedIcon />}
                                        selectedIcon={<LabelIcon />}
                                        label="Labels"
                                    />
                                </Md3NavigationRailSection>
                            </Md3NavigationRail>

                            <Box
                                component="main"
                                sx={{
                                    flex: 1,
                                    p: 3,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1.5,
                                    overflow: 'auto',
                                }}
                            >
                                <Typography
                                    variant="h5"
                                    sx={{ textTransform: 'capitalize' }}
                                >
                                    {active}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {DESTINATION_DESCRIPTIONS[active]}
                                </Typography>
                            </Box>
                        </Box>
                    </Stack>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta = {
    title: 'Components/Navigation Rail',
    component: NavigationRailShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'M3 Expressive `Md3NavigationRail` supporting collapsed (96dp) and expanded (240dp) states with smooth bidirectional pill morphing, standard & modal overlay variants, FAB slot, section headers, and icon/trailing badges.',
            },
        },
    },
};

export default meta;
type Story = StoryObj;

export const InteractiveRail: Story = {};
