import React from 'react';
import {
  Box, Grid, Paper, Typography, Avatar, List, ListItem, ListItemIcon, ListItemText, TextField, Select, MenuItem, Button, Divider, InputAdornment, IconButton
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupIcon from '@mui/icons-material/Group';
import TuneIcon from '@mui/icons-material/Tune';
import SearchIcon from '@mui/icons-material/Search';

const navItems = [
  { icon: <PersonIcon />, label: 'Personal Information' },
  { icon: <LockIcon />, label: 'Permissions', selected: true },
  { icon: <GroupIcon />, label: 'Stritaire' },
  { icon: <VpnKeyIcon />, label: 'API Keys' },
  { icon: <SettingsIcon />, label: 'Daetdetaic' },
  { icon: <GroupIcon />, label: 'Gnuolteam' },
  { icon: <TuneIcon />, label: 'Preferences' },
];

export default function UserProfileSettings() {
  return (
    <Box sx={{ minHeight: '100vh', background: '#f7f9fb', p: { xs: 1, sm: 3 } }}>
      <Paper elevation={1} sx={{ borderRadius: 3, p: { xs: 1, sm: 3 }, maxWidth: 1300, mx: 'auto', mt: 3 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h5" fontWeight={700}>User Profile & Settings</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <TextField size="small" placeholder="Search/filters" InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton><SearchIcon /></IconButton>
                </InputAdornment>
              )
            }} />
            <Avatar src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=40&h=40&q=80" />
          </Box>
        </Box>
        <Grid container spacing={2}>
          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper variant="outlined" sx={{ borderRadius: 2, p: 0 }}>
              <List>
                {navItems.map((item, idx) => (
                  <ListItem button key={item.label} selected={item.selected} sx={{ pl: 3 }}>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.label} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Paper variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
              <Typography fontWeight={600} mb={2}>User Profila Information</Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=400&h=120&q=80" alt="profile" style={{ width: '100%', borderRadius: 8, objectFit: 'cover', height: 120 }} />
                  </Box>
                  <Select fullWidth size="small" defaultValue="Worrntwo Said Noreis" sx={{ mb: 2 }}>
                    <MenuItem value="Worrntwo Said Noreis">Worrntwo Said Noreis</MenuItem>
                  </Select>
                  <Select fullWidth size="small" defaultValue="Somod Mainos" sx={{ mb: 2 }}>
                    <MenuItem value="Somod Mainos">Somod Mainos</MenuItem>
                  </Select>
                  <Select fullWidth size="small" defaultValue="Momed Maron" sx={{ mb: 2 }}>
                    <MenuItem value="Momed Maron">Momed Maron</MenuItem>
                  </Select>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mt: 2 }}>
                    <Typography fontWeight={600} fontSize={15} mb={1}>Sane / Sttone / Tositt</Typography>
                    <Typography fontSize={13} color="text.secondary" mb={2}>Lorem Ipsum puntate est inoothooototy titaal oodfratching and otties.</Typography>
                    <Button variant="contained" color="primary">Boet Sobilge</Button>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 2 }}>
                    <Typography fontWeight={600} fontSize={15} mb={1}>Wotsising</Typography>
                    <Typography fontSize={13} color="text.secondary" mb={2}>Motirne Metdaos\nDutm ipoolu suhratbmtrt doooioeist oou anetitmionte afhe oontao broilcrising kosttrie akti'sind kootios.</Typography>
                    <Select fullWidth size="small" defaultValue="Somtniot" sx={{ mb: 2 }}>
                      <MenuItem value="Somtniot">Somtniot</MenuItem>
                    </Select>
                    <Select fullWidth size="small" defaultValue="API ktnrr" sx={{ mb: 2 }}>
                      <MenuItem value="API ktnrr">API ktnrr</MenuItem>
                    </Select>
                    <Select fullWidth size="small" defaultValue="Utremimy" sx={{ mb: 2 }}>
                      <MenuItem value="Utremimy">Utremimy</MenuItem>
                    </Select>
                    <Select fullWidth size="small" defaultValue="Memsd Maon" sx={{ mb: 2 }}>
                      <MenuItem value="Memsd Maon">Memsd Maon</MenuItem>
                    </Select>
                    <Select fullWidth size="small" defaultValue="Morrecheateios" sx={{ mb: 2 }}>
                      <MenuItem value="Morrecheateios">Morrecheateios</MenuItem>
                    </Select>
                    <Button variant="contained" color="primary">Soltce</Button>
                  </Paper>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
