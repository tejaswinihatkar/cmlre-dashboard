import React from 'react';
import { AppBar, Toolbar, Typography, Box, Drawer, List, ListItem, ListItemIcon, ListItemText, CssBaseline, Grid, Card, CardContent, CardHeader } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import UploadIcon from '@mui/icons-material/CloudUpload';
import VisualizeIcon from '@mui/icons-material/BarChart';
import SearchIcon from '@mui/icons-material/Search';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import SettingsIcon from '@mui/icons-material/Settings';
import { Link } from 'react-router-dom';

const drawerWidth = 240;

const chartData = [
  { name: 'Day 1', Records: 4000 },
  { name: 'Day 2', Records: 3000 },
  { name: 'Day 3', Records: 2000 },
  { name: 'Day 4', Records: 2780 },
  { name: 'Day 5', Records: 1890 },
];

export default function Dashboard() {
  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            CMLRE Marine Data Platform
          </Typography>
          <SearchIcon sx={{ mr: 1 }} />
          <Typography>Search</Typography>
          <Box sx={{ ml: 4, display: 'flex', alignItems: 'center', cursor: 'pointer' }} component={Link} to="/user-profile">
            <PersonOutlineIcon />
            <Typography variant="body1" sx={{ ml: 1 }}>Welcome, User</Typography>
          </Box>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {/* Main Dashboard */}
            <ListItem button component={Link} to="/marine-dashboard">
              <ListItemIcon><DashboardIcon /></ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItem>
            {/* Data Upload Interface */}
            <ListItem button component={Link} to="/upload">
              <ListItemIcon><UploadIcon /></ListItemIcon>
              <ListItemText primary="Upload" />
            </ListItem>
            {/* Visualization Dashboard */}
            <ListItem button component={Link} to="/visualization">
              <ListItemIcon><VisualizeIcon /></ListItemIcon>
              <ListItemText primary="Visualization" />
            </ListItem>
            {/* AI Analysis Modules */}
            <ListItem button component={Link} to="/ai-tools">
              <ListItemIcon><SettingsIcon /></ListItemIcon>
              <ListItemText primary="AI Tools" />
            </ListItem>
            {/* Search & Browse */}
            <ListItem button component={Link} to="/advanced-search">
              <ListItemIcon><SearchIcon /></ListItemIcon>
              <ListItemText primary="Search" />
            </ListItem>
            {/* Settings */}
            <ListItem button component={Link} to="/settings">
              <ListItemIcon><PersonOutlineIcon /></ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          mt: 8,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <Grid container spacing={3} sx={{ flexGrow: 0 }}>
          {/* Row 1 */}
          <Grid item xs={12} sm={6}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title="Recent Uploads" />
              <CardContent>
                <Typography variant="h4">5 new</Typography>
                <Typography color="text.secondary">in the last 24 hours</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title="Total Records" />
              <CardContent>
                <Typography variant="h4">12,456</Typography>
                <Typography color="text.secondary">Total records to date</Typography>
              </CardContent>
            </Card>
          </Grid>
          {/* Row 2 */}
          <Grid item xs={12} sm={6}>
            <Card sx={{ height: '100%' }}>
              <CardHeader title="Data Trends" />
              <CardContent>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="Records" stroke="#8884d8" activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </Grid>
          {/* Quick Access box removed as requested */}
        </Grid>
        {/* Reports List Section */}
        <Box sx={{ mt: 5 }}>
          <Card sx={{ borderRadius: 2, boxShadow: 1 }}>
            <CardHeader title="Available Reports" />
            <CardContent>
              <List>
                <ListItem>
                  <ListItemText primary="Annual Marine Biodiversity Report 2024" secondary="Published: Jan 2025" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Ocean Temperature Trends Q1-Q2" secondary="Published: Jul 2025" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Vessel Traffic Density Analysis" secondary="Published: Jun 2025" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Sensor Readings Correlation Study" secondary="Published: May 2025" />
                </ListItem>
                <ListItem>
                  <ListItemText primary="Geological Survey Summary" secondary="Published: Mar 2025" />
                </ListItem>
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}