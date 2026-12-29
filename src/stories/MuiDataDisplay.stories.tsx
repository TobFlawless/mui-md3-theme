import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Md3RichTooltip } from '../index.js';

interface SampleRow {
    id: number;
    component: string;
    category: string;
    spec: string;
    status: 'Aligned' | 'Expressive';
}

const SAMPLE_ROWS: SampleRow[] = [
    {
        id: 1,
        component: 'MuiButton',
        category: 'Actions',
        spec: '32–96dp pill + spring press morph',
        status: 'Expressive',
    },
    {
        id: 2,
        component: 'MuiSwitch',
        category: 'Selection',
        spec: '52x32dp track + check/dash handle icons',
        status: 'Aligned',
    },
    {
        id: 3,
        component: 'MuiSlider',
        category: 'Selection',
        spec: '16dp track + 4x44dp handle + stop dots',
        status: 'Expressive',
    },
    {
        id: 4,
        component: 'MuiTable',
        category: 'Data Display',
        spec: 'Tonal header + hairline outlineVariant rows',
        status: 'Aligned',
    },
    {
        id: 5,
        component: 'MuiDialog',
        category: 'Overlays',
        spec: '28dp corners + 32% scrim backdrop',
        status: 'Aligned',
    },
    {
        id: 6,
        component: 'MuiBottomNavigation',
        category: 'Navigation',
        spec: '80dp bar + 64x32dp active indicator pill',
        status: 'Aligned',
    },
];

function MuiDataDisplayShowcase() {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(4);
    const [selectedIds, setSelectedIds] = useState<number[]>([1, 3]);

    const visibleRows = SAMPLE_ROWS.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage,
    );

    const toggleRow = (id: number) =>
        setSelectedIds((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id],
        );

    return (
        <Stack spacing={3}>
            <Card>
                <CardHeader
                    title="Table & TablePagination"
                    subheader="Themed TableContainer, tonal TableHead, hover/selected TableRow states, and TablePagination."
                />
                <CardContent>
                    <TableContainer component={Paper} variant="outlined">
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell padding="checkbox">
                                        <Checkbox
                                            indeterminate={
                                                selectedIds.length > 0 &&
                                                selectedIds.length <
                                                    SAMPLE_ROWS.length
                                            }
                                            checked={
                                                selectedIds.length ===
                                                SAMPLE_ROWS.length
                                            }
                                            onChange={(e) =>
                                                setSelectedIds(
                                                    e.target.checked
                                                        ? SAMPLE_ROWS.map(
                                                              (r) => r.id,
                                                          )
                                                        : [],
                                                )
                                            }
                                            slotProps={{
                                                input: {
                                                    'aria-label':
                                                        'Select all rows',
                                                },
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>Component</TableCell>
                                    <TableCell>Category</TableCell>
                                    <TableCell>MD3 Spec Highlights</TableCell>
                                    <TableCell align="right">Level</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {visibleRows.map((row) => {
                                    const selected = selectedIds.includes(
                                        row.id,
                                    );
                                    return (
                                        <TableRow
                                            key={row.id}
                                            hover
                                            selected={selected}
                                            onClick={() => toggleRow(row.id)}
                                            sx={{ cursor: 'pointer' }}
                                        >
                                            <TableCell padding="checkbox">
                                                <Checkbox
                                                    checked={selected}
                                                    slotProps={{
                                                        input: {
                                                            'aria-label': `Select ${row.component}`,
                                                        },
                                                    }}
                                                />
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    fontFamily: 'monospace',
                                                    fontWeight: 600,
                                                }}
                                            >
                                                {row.component}
                                            </TableCell>
                                            <TableCell>
                                                {row.category}
                                            </TableCell>
                                            <TableCell>{row.spec}</TableCell>
                                            <TableCell align="right">
                                                <Chip
                                                    size="small"
                                                    label={row.status}
                                                    color={
                                                        row.status ===
                                                        'Expressive'
                                                            ? 'primary'
                                                            : 'secondary'
                                                    }
                                                />
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                        <TablePagination
                            component="div"
                            count={SAMPLE_ROWS.length}
                            page={page}
                            rowsPerPage={rowsPerPage}
                            rowsPerPageOptions={[4, 6]}
                            onPageChange={(_, nextPage) => setPage(nextPage)}
                            onRowsPerPageChange={(e) => {
                                setRowsPerPage(parseInt(e.target.value, 10));
                                setPage(0);
                            }}
                        />
                    </TableContainer>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Avatars, Badges & Tooltips"
                    subheader="Primary/secondary container-safe Avatars, 6dp dot / 16dp pill Badges, plain inverseSurface Tooltips, and Rich Tooltips."
                />
                <CardContent>
                    <Stack spacing={2.5}>
                        <Stack
                            direction="row"
                            spacing={3}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Avatar sx={{ bgcolor: 'primary.main' }}>JD</Avatar>
                            <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                AL
                            </Avatar>
                            <Avatar>MD</Avatar>
                            <AvatarGroup max={4}>
                                <Avatar sx={{ bgcolor: 'primary.main' }}>
                                    A
                                </Avatar>
                                <Avatar sx={{ bgcolor: 'secondary.main' }}>
                                    B
                                </Avatar>
                                <Avatar>C</Avatar>
                                <Avatar>D</Avatar>
                                <Avatar>E</Avatar>
                            </AvatarGroup>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={3}
                            useFlexGap
                            sx={{ flexWrap: 'wrap', alignItems: 'center' }}
                        >
                            <Badge variant="dot" color="error">
                                <NotificationsIcon />
                            </Badge>
                            <Badge badgeContent={5} color="error">
                                <MailIcon />
                            </Badge>
                            <Badge badgeContent={128} max={99} color="primary">
                                <NotificationsIcon />
                            </Badge>
                            <Tooltip title="Plain MD3 Tooltip (inverseSurface)">
                                <Button variant="outlined" size="small">
                                    Hover Plain Tooltip
                                </Button>
                            </Tooltip>
                            <Md3RichTooltip
                                subhead="Rich Tooltip"
                                description="Displays multi-line context and interactive actions on surfaceContainer."
                                actions={
                                    <Button size="xs" variant="text">
                                        Action
                                    </Button>
                                }
                            >
                                <Button variant="outlined" size="small">
                                    Hover Rich Tooltip
                                </Button>
                            </Md3RichTooltip>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title="Accordions"
                    subheader="Rounded MD3 surfaces with subtle outlineVariant borders and smooth Collapse transitions."
                />
                <CardContent>
                    <Stack spacing={1}>
                        <Accordion defaultExpanded>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 500 }}
                                >
                                    How does dynamic color work?
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Pass any brand hex to{' '}
                                    <code>createMd3Theme</code> and HCT tonal
                                    palettes generate WCAG-accessible surfaces,
                                    containers, and text roles in both Light and
                                    Dark mode.
                                </Typography>
                            </AccordionDetails>
                        </Accordion>
                        <Accordion>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                <Typography
                                    variant="subtitle1"
                                    sx={{ fontWeight: 500 }}
                                >
                                    Does it require rewriting existing MUI code?
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    No. Existing standard MUI components update
                                    automatically through the theme, and M3
                                    Expressive components can be adopted
                                    incrementally.
                                </Typography>
                            </AccordionDetails>
                        </Accordion>
                        <Accordion disabled>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                <Typography variant="subtitle1">
                                    Disabled Accordion
                                </Typography>
                            </AccordionSummary>
                        </Accordion>
                    </Stack>
                </CardContent>
            </Card>
        </Stack>
    );
}

const meta: Meta<typeof MuiDataDisplayShowcase> = {
    title: 'MUI Components/Data Display & Tables',
    component: MuiDataDisplayShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Standard MUI data display components themed for MD3: `Table` + `TablePagination`, `Avatar` / `AvatarGroup`, `Badge`, `Tooltip` (plain vs. `Md3RichTooltip`), and `Accordion`.',
            },
        },
    },
};

export default meta;
type Story = StoryObj<typeof MuiDataDisplayShowcase>;

export const Overview: Story = {};
