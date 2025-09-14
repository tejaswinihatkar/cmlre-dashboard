import React, { useState } from 'react';
import { Box, Typography, Tabs, Tab, Grid, Card, CardContent, CardMedia, Paper } from '@mui/material';

const articles = [
  { title: 'Marine Biodiversity Insights', summary: 'A comprehensive article on marine biodiversity trends in 2025.' },
  { title: 'Ocean Temperature Analysis', summary: 'How ocean temperature is changing over time.' },
];
const images = [
  { src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=facearea&w=400&h=200&q=80', title: 'Coral Reef' },
  { src: 'https://images.unsplash.com/photo-1465101178521-c1a9136a3b41?auto=format&fit=facearea&w=400&h=200&q=80', title: 'Ocean Surface' },
];
const graphs = [
  { title: 'Temperature Trends', img: 'https://quickchart.io/chart?c={type:%27line%27,data:{labels:[1,2,3,4],datasets:[{label:%22Temp%22,data:[22,23,21,24]}]}}' },
  { title: 'Vessel Traffic', img: 'https://quickchart.io/chart?c={type:%27bar%27,data:{labels:[%22Jan%22,%22Feb%22,%22Mar%22],datasets:[{label:%22Traffic%22,data:[120,150,90]}]}}' },
];

export default function VisualizationDashboard() {
  const [tab, setTab] = useState(0);
  return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f4f8fb 0%, #e9f0fa 100%)', p: { xs: 1, sm: 3 } }}>
      <Paper elevation={3} sx={{ borderRadius: 4, p: { xs: 2, sm: 5 }, maxWidth: 1200, mx: 'auto', mt: 6, boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.10)' }}>
        <Typography variant="h4" fontWeight={800} mb={4} sx={{ letterSpacing: 1, color: '#1a237e' }}>Visualization Dashboard</Typography>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ mb: 4, '& .MuiTab-root': { fontWeight: 600, fontSize: 18, color: '#5c6bc0' }, '& .Mui-selected': { color: '#1a237e' } }}
          TabIndicatorProps={{ style: { background: '#3949ab', height: 4, borderRadius: 2 } }}
        >
          <Tab label="Articles" />
          <Tab label="Images" />
          <Tab label="Graphs" />
        </Tabs>
        {tab === 0 && (
          <Grid container spacing={3}>
            {articles.map((a, i) => (
              <Grid item xs={12} sm={6} key={i}>
                <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 2, transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-6px) scale(1.03)', boxShadow: 6, background: '#f5f7fa' } }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} sx={{ color: '#283593' }}>{a.title}</Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>{a.summary}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
        {tab === 1 && (
          <Grid container spacing={3}>
            {images.map((img, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-6px) scale(1.03)', boxShadow: 6 } }}>
                  <CardMedia component="img" height="180" image={img.src} alt={img.title} sx={{ objectFit: 'cover' }} />
                  <CardContent>
                    <Typography fontWeight={600} sx={{ color: '#283593' }}>{img.title}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
        {tab === 2 && (
          <Grid container spacing={3}>
            {graphs.map((g, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card sx={{ borderRadius: 3, boxShadow: 2, overflow: 'hidden', transition: 'transform 0.2s, box-shadow 0.2s', '&:hover': { transform: 'translateY(-6px) scale(1.03)', boxShadow: 6 } }}>
                  <CardMedia component="img" height="180" image={g.img} alt={g.title} sx={{ objectFit: 'contain', background: '#f4f6fa' }} />
                  <CardContent>
                    <Typography fontWeight={600} sx={{ color: '#283593' }}>{g.title}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  );
}
