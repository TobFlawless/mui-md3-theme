import Autocomplete from '@mui/material/Autocomplete';
import Avatar from '@mui/material/Avatar';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormLabel from '@mui/material/FormLabel';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Select from '@mui/material/Select';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { de } from 'date-fns/locale';
import { useState } from 'react';
import { Md3SearchBar } from '../index.js';

const SEARCH_ITEMS = [
    'Open Campus 2026',
    'Akademische Feier',
    'Company Talks',
    'Seating Plan',
    'Feedback Overview',
];

function InputsAndPickersShowcase() {
    const [env, setEnv] = useState('dev');
    const [date, setDate] = useState<Date | null>(() => new Date());
    const [radio, setRadio] = useState('standard');
    const [query, setQuery] = useState('');
    const [sliderVal, setSliderVal] = useState(55);
    const [discreteVal, setDiscreteVal] = useState(40);

    const filteredSearch = SEARCH_ITEMS.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase()),
    );

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={de}>
            <Stack spacing={3}>
                <Card>
                    <CardHeader title="TextFields, Select & MUI X DatePicker" />
                    <CardContent>
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <TextField
                                    fullWidth
                                    label="Outlined TextField"
                                    defaultValue="BA Rhein-Main"
                                    helperText="Helper text"
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <TextField
                                    fullWidth
                                    label="Error State"
                                    defaultValue="invalid!"
                                    error
                                    helperText="Only lowercase letters and hyphens"
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <TextField
                                    fullWidth
                                    variant="filled"
                                    label="Filled TextField"
                                    defaultValue="Filled variant"
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <FormControl fullWidth>
                                    <InputLabel id="sb-env-label">
                                        Environment
                                    </InputLabel>
                                    <Select
                                        labelId="sb-env-label"
                                        label="Environment"
                                        value={env}
                                        onChange={(e) => setEnv(e.target.value)}
                                    >
                                        <MenuItem value="dev">
                                            Development
                                        </MenuItem>
                                        <MenuItem value="int">
                                            Integration
                                        </MenuItem>
                                        <MenuItem value="prod">
                                            Production
                                        </MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <DatePicker
                                    label="MUI X DatePicker"
                                    value={date}
                                    onChange={(next) => setDate(next)}
                                    slotProps={{
                                        textField: { fullWidth: true },
                                    }}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <TimePicker
                                    label="MUI X TimePicker"
                                    value={date}
                                    onChange={(next) => setDate(next)}
                                    slotProps={{
                                        textField: { fullWidth: true },
                                    }}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <Autocomplete
                                    options={SEARCH_ITEMS}
                                    defaultValue={SEARCH_ITEMS[0]}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="MD3 Autocomplete"
                                        />
                                    )}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                                <TextField
                                    fullWidth
                                    label="Disabled"
                                    defaultValue="Read only"
                                    disabled
                                />
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader
                        title="Md3SearchBar & M3 Expressive Sliders"
                        subheader="56dp pill search bar with docked results and 16dp expressive sliders with vertical handle."
                    />
                    <CardContent>
                        <Stack spacing={3}>
                            <Md3SearchBar
                                value={query}
                                onChange={setQuery}
                                placeholder="Search events, forms, or guests…"
                                trailing={
                                    <Avatar
                                        sx={{
                                            width: 32,
                                            height: 32,
                                            fontSize: '0.8125rem',
                                        }}
                                    >
                                        TH
                                    </Avatar>
                                }
                            >
                                {filteredSearch.length > 0 ? (
                                    filteredSearch.map((item) => (
                                        <ListItemButton
                                            key={item}
                                            onMouseDown={(e) => {
                                                e.preventDefault();
                                                setQuery(item);
                                            }}
                                        >
                                            <ListItemText primary={item} />
                                        </ListItemButton>
                                    ))
                                ) : (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        sx={{ px: 2, py: 1 }}
                                    >
                                        No matches for “{query}”
                                    </Typography>
                                )}
                            </Md3SearchBar>

                            <Grid container spacing={4}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ mb: 1 }}
                                    >
                                        Continuous Slider ({sliderVal}%)
                                    </Typography>
                                    <Slider
                                        value={sliderVal}
                                        valueLabelDisplay="auto"
                                        onChange={(_e, next) =>
                                            setSliderVal(next as number)
                                        }
                                        aria-label="Continuous slider"
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Typography
                                        variant="subtitle2"
                                        sx={{ mb: 1 }}
                                    >
                                        Discrete Slider with Stop Indicators (
                                        {discreteVal})
                                    </Typography>
                                    <Slider
                                        value={discreteVal}
                                        step={20}
                                        marks
                                        min={0}
                                        max={100}
                                        valueLabelDisplay="auto"
                                        onChange={(_e, next) =>
                                            setDiscreteVal(next as number)
                                        }
                                        aria-label="Discrete slider"
                                    />
                                </Grid>
                            </Grid>
                        </Stack>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader title="Switches, Checkboxes & Radios" />
                    <CardContent>
                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <FormGroup>
                                    <FormControlLabel
                                        control={<Switch defaultChecked />}
                                        label="MD3 Switch with icons (on)"
                                    />
                                    <FormControlLabel
                                        control={<Switch />}
                                        label="MD3 Switch with icons (off)"
                                    />
                                    <FormControlLabel
                                        control={
                                            <Switch hideIcons defaultChecked />
                                        }
                                        label="Without icons (hideIcons, on)"
                                    />
                                    <FormControlLabel
                                        control={<Switch hideIcons />}
                                        label="Without icons (hideIcons, off)"
                                    />
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                size="small"
                                                defaultChecked
                                            />
                                        }
                                        label="Compact switch (size=small)"
                                    />
                                    <FormControlLabel
                                        control={
                                            <Switch size="small" hideIcons />
                                        }
                                        label="Compact switch (size=small, hideIcons)"
                                    />
                                    <FormControlLabel
                                        control={
                                            <Switch disabled defaultChecked />
                                        }
                                        label="Disabled (on)"
                                    />
                                    <FormControlLabel
                                        control={<Switch disabled />}
                                        label="Disabled (off)"
                                    />
                                </FormGroup>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Stack spacing={2}>
                                    <FormGroup row>
                                        <FormControlLabel
                                            control={
                                                <Checkbox defaultChecked />
                                            }
                                            label="Checked"
                                        />
                                        <FormControlLabel
                                            control={<Checkbox />}
                                            label="Unchecked"
                                        />
                                        <FormControlLabel
                                            control={<Checkbox indeterminate />}
                                            label="Indeterminate"
                                        />
                                    </FormGroup>
                                    <FormControl>
                                        <FormLabel>Rollout Wave</FormLabel>
                                        <RadioGroup
                                            row
                                            value={radio}
                                            onChange={(e) =>
                                                setRadio(e.target.value)
                                            }
                                        >
                                            <FormControlLabel
                                                value="early"
                                                control={<Radio />}
                                                label="Early"
                                            />
                                            <FormControlLabel
                                                value="standard"
                                                control={<Radio />}
                                                label="Standard"
                                            />
                                            <FormControlLabel
                                                value="pinned"
                                                control={<Radio />}
                                                label="Pinned"
                                            />
                                        </RadioGroup>
                                    </FormControl>
                                </Stack>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </Stack>
        </LocalizationProvider>
    );
}

const meta: Meta = {
    title: 'Components/Inputs & Selection',
    component: InputsAndPickersShowcase,
    tags: ['autodocs'],
    parameters: {
        docs: {
            description: {
                component:
                    'Themed MUI form controls & pickers: outlined/filled `TextField`, `Select`, `Autocomplete`, `DatePicker`, `TimePicker` (24h/12h), `Md3SearchBar`, `Switch` (check/dash icons + `hideIcons`), `Checkbox`, `RadioGroup`, and `Slider` (16dp track, 4x44dp handle, concentric stop dots).',
            },
        },
    },
};

export default meta;
type Story = StoryObj;

export const FormControls: Story = {};
