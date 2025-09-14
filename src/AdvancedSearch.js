import React from 'react';
import {
  Box, Grid, Paper, Typography, TextField, Select, MenuItem, Checkbox, FormControlLabel, Button, InputAdornment, IconButton, List, ListItem, ListItemAvatar, Avatar, ListItemText, Pagination
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MapIcon from '@mui/icons-material/Public';

const ResultCard = ({ title, subtitle, img }) => (
  <Paper variant="outlined" sx={{ mb: 2, p: 1.5, display: 'flex', alignItems: 'center', borderRadius: 2 }}>
    <Avatar variant="rounded" src={img} sx={{ width: 56, height: 56, mr: 2 }}>
      <MapIcon />
    </Avatar>
    <Box>
      <Typography fontWeight={600} fontSize={15}>{title}</Typography>
      <Typography fontSize={13} color="text.secondary">{subtitle}</Typography>
    </Box>
  </Paper>
);

export default function AdvancedSearch() {
  return (
    <Box sx={{ minHeight: '100vh', background: '#fafbfc', p: { xs: 1, sm: 3 } }}>
      <Paper elevation={1} sx={{ borderRadius: 3, p: { xs: 1, sm: 3 }, maxWidth: 1200, mx: 'auto', mt: 3 }}>
        {/* Advanced Search Bar */}
        <Paper variant="outlined" sx={{ p: 2, mb: 3, borderRadius: 2 }}>
          <Typography variant="h6" fontWeight={700} mb={2}>Advanced Search</Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={2}><TextField label="Keywords" size="small" fullWidth /></Grid>
            <Grid item xs={12} sm={2}><TextField label="Data Originator" size="small" fullWidth /></Grid>
            <Grid item xs={12} sm={2}><TextField label="Sensor Type" size="small" fullWidth /></Grid>
            <Grid item xs={12} sm={2}><TextField label="Platform" size="small" fullWidth /></Grid>
            <Grid item xs={12} sm={2}><TextField label="Depth Range (m)" size="small" fullWidth /></Grid>
            <Grid item xs={12} sm={2}>
              <TextField label="Geographic Area" size="small" fullWidth InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton><MapIcon /></IconButton>
                  </InputAdornment>
                )
              }} />
            </Grid>
          </Grid>
        </Paper>
        <Grid container spacing={2}>
          {/* Filter Sidebar */}
          <Grid item xs={12} md={4} lg={3}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 2 }}>
              <Typography fontWeight={600} mb={2}>Filter Sidebar</Typography>
              <Typography fontWeight={500} mb={1}>Data Type</Typography>
              <Box sx={{ mb: 2 }}>
                <FormControlLabel control={<Checkbox defaultChecked />} label="Oceanographic" />
                <FormControlLabel control={<Checkbox />} label="Biological" />
                <FormControlLabel control={<Checkbox />} label="Geological" />
                <FormControlLabel control={<Checkbox />} label="Atmospheric" />
              </Box>
              <Typography fontWeight={500} mb={1}>Date Range</Typography>
              <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
                <Select size="small" defaultValue="Start"><MenuItem value="Start">Start</MenuItem></Select>
                <Select size="small" defaultValue="2020/2022"><MenuItem value="2020/2022">2020/2022</MenuItem></Select>
              </Box>
              <Typography fontWeight={500} mb={1}>Location</Typography>
              <Select size="small" defaultValue="Seerdefined" fullWidth sx={{ mb: 1 }}>
                <MenuItem value="Seerdefined">Seerdefined</MenuItem>
              </Select>
              <TextField size="small" placeholder="Search Shvter" fullWidth sx={{ mb: 2 }} InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchIcon />
                  </InputAdornment>
                )
              }} />
              <Box sx={{ width: '100%', height: 100, background: '#f5f5f5', borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="text.secondary">[Map]</Typography>
              </Box>
            </Paper>
          </Grid>
          {/* Results Grid/List */}
          <Grid item xs={12} md={8} lg={9}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 2 }}>
              <Typography fontWeight={600} mb={2}>Results Grid/List</Typography>
              <Box sx={{ mb: 2 }}>
                <FormControlLabel control={<Checkbox defaultChecked />} label="Sort by: Date (Newest), Relevancy, Data Type" />
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <ResultCard title="Marv Tatle" subtitle="Pineslor ma Mieris\nUnd 20.2022" img="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=56&h=56&q=80" />
                  <ResultCard title="Data Type" subtitle="Pinestr ma Main'earia\nUnd 30.2022" img="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=56&h=56&q=80" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <ResultCard title="Marv Tatle" subtitle="Pirrestorma Miesis\nUnd 10.2022" img="https://images.unsplash.com/photo-1465101178521-c1a9136a3b41?auto=format&fit=facearea&w=56&h=56&q=80" />
                  <ResultCard title="Marv Tytle" subtitle="Pinesor ma Miesis\nUnd 10.2022" img="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=facearea&w=56&h=56&q=80" />
                </Grid>
              </Grid>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mt: 2 }}>
                <Typography sx={{ mr: 2 }}>Pagination Controls</Typography>
                <Pagination count={2} page={1} variant="outlined" shape="rounded" />
                <Button sx={{ ml: 1 }} size="small">Previous</Button>
                <Button sx={{ ml: 1 }} size="small">Next</Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
