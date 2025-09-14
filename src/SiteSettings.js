import React, { useState } from 'react';
import {
  Box, Paper, Typography, Grid, Switch, FormControlLabel, TextField, Button, Divider, Select, MenuItem
} from '@mui/material';

export default function SiteSettings() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState(true);
  const [siteTitle, setSiteTitle] = useState('CMLRE Marine Data Platform');

  return (
    <Box sx={{ minHeight: '100vh', background: '#f7f9fb', p: { xs: 1, sm: 3 } }}>
      <Paper elevation={1} sx={{ borderRadius: 3, p: { xs: 2, sm: 4 }, maxWidth: 700, mx: 'auto', mt: 5 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>Website Settings</Typography>
        <Divider sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField
              label="Site Title"
              value={siteTitle}
              onChange={e => setSiteTitle(e.target.value)}
              fullWidth
              sx={{ mb: 2 }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={<Switch checked={darkMode} onChange={e => setDarkMode(e.target.checked)} />}
              label="Enable Dark Mode"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={<Switch checked={notifications} onChange={e => setNotifications(e.target.checked)} />}
              label="Enable Notifications"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography sx={{ mb: 1 }}>Language</Typography>
            <Select
              value={language}
              onChange={e => setLanguage(e.target.value)}
              fullWidth
              size="small"
            >
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="fr">French</MenuItem>
              <MenuItem value="es">Spanish</MenuItem>
              <MenuItem value="hi">Hindi</MenuItem>
            </Select>
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="contained" color="primary">Save Settings</Button>
        </Box>
      </Paper>
    </Box>
  );
}
