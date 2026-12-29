import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ExploreIcon from '@mui/icons-material/Explore';
import FolderIcon from '@mui/icons-material/Folder';
import HomeIcon from '@mui/icons-material/Home';
import InboxIcon from '@mui/icons-material/Inbox';
import MenuIcon from '@mui/icons-material/Menu';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SettingsIcon from '@mui/icons-material/Settings';
import AppBar from '@mui/material/AppBar';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Popover from '@mui/material/Popover';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

function MuiNavigationShowcase() {
    const [tab, setTab] = useState(0);
    const [bottomNav, setBottomNav] = useState(0);
    const [selectedNav, setSelectedNav] = useState('inbox');
    const [drawerAnchor, setDrawerAnchor] = useState<
        'left' | 'right' | 'bottom' | null
    >(null);
    const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
    const [popoverAnchor, setPopoverAnchor] = useState<HTMLElement | null>(
        null,
    );

    const navItems = [
        { id: 'inbox', label: 'Inbox', icon: <InboxIcon /> },
        { id: 'calendar', label: 'Schedule', icon: <CalendarMonthIcon /> },
        { id: 'files', label: 'Files', icon: <FolderIcon /> },
        { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
    ];

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="AppBar & Breadcrumbs"
                    subheader="Use the top Storybook AppBar toolbar to switch between Surface (MD3) and Brand chrome."
                />
                <CardContent>
                    <Stack spacing={2.5}>
                        <AppBar position="static" sx={{ borderRadius: 2 }}>
                            <Toolbar>
                                <IconButton
                                    color="inherit"
                                    edge="start"
                                    aria-label="Open drawer"
                                    onClick={() => setDrawerAnchor('left')}
                                    sx={{ mr: 1 }}
                                >
                                    <MenuIcon />
                                </IconButton>
                                <Typography
                                    variant="h6"
                                    sx={{ flexGrow: 1, fontWeight: 600 }}
                                >
                                    Workspace
                                </Typography>
                                <Button
                                    color="inherit"
                                    onClick={(e) =>
                                        setPopoverAnchor(e.currentTarget)
                                    }
                                >
                                    Popover
                                </Button>
                                <IconButton
                                    color="inherit"
                                    aria-label="More menu"
                                    onClick={(e) =>
                                        setMenuAnchor(e.currentTarget)
                                    }
                                >
                                    <MoreVertIcon />
                                </IconButton>
                            </Toolbar>
                        </AppBar>

                        <Breadcrumbs aria-label="breadcrumb">
                            <Link
                                underline="hover"
                                color="inherit"
                                href="#home"
                                onClick={(e) => e.preventDefault()}
                                sx={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 0.5,
                                }}
                            >
                                <HomeIcon fontSize="inherit" />
                                Home
                            </Link>
                            <Link
                                underline="hover"
                                color="inherit"
                                href="#components"
                                onClick={(e) => e.preventDefault()}
                            >
                                Components
                            </Link>
                            <Typography color="text.primary">
                                Navigation
                            </Typography>
                        </Breadcrumbs>

                        <Menu
                            anchorEl={menuAnchor}
                            open={Boolean(menuAnchor)}
                            onClose={() => setMenuAnchor(null)}
                        >
                            <MenuItem onClick={() => setMenuAnchor(null)}>
                                Profile
                            </MenuItem>
                            <MenuItem onClick={() => setMenuAnchor(null)}>
                                Preferences
                            </MenuItem>
                            <Divider />
                            <MenuItem onClick={() => setMenuAnchor(null)}>
                                Sign out
                            </MenuItem>
                        </Menu>

                        <Popover
                            open={Boolean(popoverAnchor)}
                            anchorEl={popoverAnchor}
                            onClose={() => setPopoverAnchor(null)}
                            anchorOrigin={{
                                vertical: 'bottom',
                                horizontal: 'right',
                            }}
                        >
                            <Box sx={{ p: 2, maxWidth: 260 }}>
                                <Typography
                                    variant="subtitle2"
                                    sx={{ fontWeight: 600 }}
                                >
                                    MD3 Popover Surface
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 0.5 }}
                                >
                                    Rounded container on surfaceContainer with
                                    subtle elevation and outline.
                                </Typography>
                            </Box>
                        </Popover>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Tabs & BottomNavigation"
                    subheader="MD3 Tabs indicator and 80dp BottomNavigation bar with 64x32dp active pill."
                />
                <CardContent>
                    <Stack spacing={3}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs
                                value={tab}
                                onChange={(_, value: number) => setTab(value)}
                            >
                                <Tab label="Overview" />
                                <Tab label="Activity" />
                                <Tab label="Members" />
                                <Tab label="Settings" />
                            </Tabs>
                        </Box>

                        <Paper
                            variant="outlined"
                            sx={{ overflow: 'hidden', borderRadius: 2 }}
                        >
                            <BottomNavigation
                                showLabels
                                value={bottomNav}
                                onChange={(_, value: number) =>
                                    setBottomNav(value)
                                }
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
                                    label="Schedule"
                                    icon={<CalendarMonthIcon />}
                                />
                                <BottomNavigationAction
                                    label="Settings"
                                    icon={<SettingsIcon />}
                                />
                            </BottomNavigation>
                        </Paper>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Drawer & ListItemButton Selection"
                    subheader="MD3 pill-shaped ListItemButton selection and anchor-aware Drawer radii (16dp side, 28dp bottom)."
                />
                <CardContent>
                    <Stack spacing={2.5}>
                        <Paper
                            variant="outlined"
                            sx={{ maxWidth: 320, p: 1, borderRadius: 3 }}
                        >
                            <List disablePadding>
                                {navItems.map((item) => (
                                    <ListItemButton
                                        key={item.id}
                                        selected={selectedNav === item.id}
                                        onClick={() => setSelectedNav(item.id)}
                                    >
                                        <ListItemIcon>{item.icon}</ListItemIcon>
                                        <ListItemText primary={item.label} />
                                    </ListItemButton>
                                ))}
                            </List>
                        </Paper>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            useFlexGap
                            sx={{ flexWrap: 'wrap' }}
                        >
                            <Button
                                variant="outlined"
                                onClick={() => setDrawerAnchor('left')}
                            >
                                Open Left Drawer (16dp)
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => setDrawerAnchor('right')}
                            >
                                Open Right Drawer (16dp)
                            </Button>
                            <Button
                                variant="outlined"
                                onClick={() => setDrawerAnchor('bottom')}
                            >
                                Open Bottom Drawer (28dp)
                            </Button>
                        </Stack>

                        <Drawer
                            anchor={drawerAnchor ?? 'left'}
                            open={drawerAnchor !== null}
                            onClose={() => setDrawerAnchor(null)}
                        >
                            <Box
                                sx={{
                                    width:
                                        drawerAnchor === 'bottom'
                                            ? 'auto'
                                            : 280,
                                    p: 2,
                                }}
                            >
                                <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 600, px: 1.5, pb: 1 }}
                                >
                                    Navigation Drawer ({drawerAnchor})
                                </Typography>
                                <List>
                                    {navItems.map((item) => (
                                        <ListItemButton
                                            key={item.id}
                                            selected={selectedNav === item.id}
                                            onClick={() => {
                                                setSelectedNav(item.id);
                                                setDrawerAnchor(null);
                                            }}
                                        >
                                            <ListItemIcon>
                                                {item.icon}
                                            </ListItemIcon>
                                            <ListItemText
                                                primary={item.label}
                                            />
                                        </ListItemButton>
                                    ))}
                                </List>
                            </Box>
                        </Drawer>
                    </Stack>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta<typeof MuiNavigationShowcase> = {
    title: 'MUI Components/Navigation & Chrome',
    component: MuiNavigationShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Standard MUI navigation components styled by `createMd3Theme`: `AppBar`, `Breadcrumbs`, `Menu`, `Popover`, `Tabs`, `BottomNavigation`, `Drawer`, and `ListItemButton`. Toggle **Style: Default MUI** in the top toolbar to compare directly.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof MuiNavigationShowcase>;

export const Overview: Story = {};
