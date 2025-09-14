import React from 'react';
import { Box, Grid, Paper, Typography, TextField, Select, MenuItem, Checkbox, FormControlLabel, Button, Slider, IconButton } from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

// Placeholder map and chart images (replace with real components or libraries)
const MapPlaceholder = () => (
  <Box sx={{ width: '100%', height: 250, background: '#f5f5f5', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Typography color="text.secondary">[Marine Map Here]</Typography>
  </Box>
);
const ChartPlaceholder = ({ label }) => (
  <Box sx={{ width: '100%', height: 120, background: '#f5f5f5', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Typography color="text.secondary">[{label}]</Typography>
  </Box>
);

export default function MarineDashboard() {
  return (
    <Box sx={{ minHeight: '100vh', background: '#fafbfc', p: { xs: 1, sm: 3 } }}>
      <Paper elevation={1} sx={{ borderRadius: 3, p: { xs: 1, sm: 3 }, maxWidth: 1200, mx: 'auto', mt: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            <span role="img" aria-label="logo">🌊</span> Dashboard Title
          </Typography>
          <Typography>User Profile</Typography>
          <Typography>User Profile</Typography>
        </Box>
        <Grid container spacing={2}>
          {/* Left: Map and Filters */}
          <Grid item xs={12} md={5}>
            <Paper variant="outlined" sx={{ p: 2, mb: 2, borderRadius: 2 }}>
              <Typography fontWeight={600} mb={1}>Marine Data Map</Typography>
              <MapPlaceholder />
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Typography fontWeight={500} mb={1}>Date Range</Typography>
                  <Select size="small" defaultValue="2011" sx={{ mr: 1, mb: 1 }}>
                    <MenuItem value="2011">Start 2011</MenuItem>
                  </Select>
                  <Select size="small" defaultValue="2021" sx={{ mb: 1 }}>
                    <MenuItem value="2021">End 2021</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography fontWeight={500} mb={1}>Location</Typography>
                  <TextField size="small" fullWidth placeholder="Text" sx={{ mb: 1 }} />
                </Grid>
                <Grid item xs={12}>
                  <Typography fontWeight={500} mb={1}>Data Type</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    <FormControlLabel control={<Checkbox />} label="Temperature" />
                    <FormControlLabel control={<Checkbox />} label="Salinity" />
                    <FormControlLabel control={<Checkbox />} label="Currents" />
                    <FormControlLabel control={<Checkbox />} label="Vessel Tracking" />
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          {/* Right: Charts */}
          <Grid item xs={12} md={7}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Typography fontWeight={600} mb={1}>Ocean Temperature Trends</Typography>
                  <ChartPlaceholder label="Ocean Temp Chart" />
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Typography fontWeight={600} mb={1}>Vessel Traffic Density</Typography>
                  <ChartPlaceholder label="Vessel Traffic Chart" />
                </Paper>
              </Grid>
              <Grid item xs={12}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Typography fontWeight={600} mb={1}>Sensor Readings Correlation</Typography>
                  <ChartPlaceholder label="Sensor Correlation Chart" />
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        {/* Temporal Navigation */}
        <Paper variant="outlined" sx={{ mt: 3, p: 2, borderRadius: 2 }}>
          <Typography fontWeight={600} mb={2}>Temporal Navigation</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton><PauseIcon /></IconButton>
            <Slider min={0} max={12} defaultValue={6} sx={{ flex: 1 }} />
            <Typography>Jan 2023</Typography>
            <Typography>Dec 2023</Typography>
            <IconButton><PlayArrowIcon /></IconButton>
            <Button variant="outlined" size="small">Step/Backany</Button>
          </Box>
        </Paper>
      </Paper>
    </Box>
  );
}
