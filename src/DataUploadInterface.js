import React, { useRef, useState } from 'react';
import { Box, Button, Grid, MenuItem, Select, TextField, Typography, Paper } from '@mui/material';

export default function DataUploadInterface() {
  const [files, setFiles] = useState([]);
  const [category, setCategory] = useState('Oceanographic');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setFiles(Array.from(e.dataTransfer.files));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleBoxClick = () => {
    inputRef.current.click();
  };

  const handleUpload = (e) => {
    e.preventDefault();
    // Implement upload logic here
    alert('Upload submitted!');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fcfcfc' }}>
      <Paper elevation={0} sx={{ p: { xs: 2, sm: 4 }, width: 500, maxWidth: '95%', background: 'transparent' }}>
        <Box
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={handleBoxClick}
          sx={{
            border: '2px dashed #bbb',
            borderRadius: 4,
            height: 200,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            mb: 4,
            background: '#fff',
            transition: 'border 0.2s',
            '&:hover': { borderColor: '#1976d2' },
          }}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          <Box sx={{ mb: 1 }}>
            <svg width="40" height="40" fill="none" stroke="#bbb" strokeWidth="2" strokeDasharray="4 4" viewBox="0 0 24 24"><path d="M12 19V6M12 6l-5 5M12 6l5 5"/><rect x="4" y="19" width="16" height="2" rx="1"/></svg>
          </Box>
          <Typography sx={{ color: '#888', fontSize: 18, textAlign: 'center' }}>
            Drag and drop files here<br />or click to browse
          </Typography>
          {files.length > 0 && (
            <Typography sx={{ mt: 2, color: '#1976d2', fontSize: 15 }}>
              {files.map(f => f.name).join(', ')}
            </Typography>
          )}
        </Box>
        <form onSubmit={handleUpload}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography sx={{ fontWeight: 500, mb: 1 }}>Metdata</Typography>
              <TextField
                label="Title"
                variant="outlined"
                size="small"
                fullWidth
                value={title}
                onChange={e => setTitle(e.target.value)}
                sx={{ mb: 1 }}
              />
              <TextField
                label="Description"
                variant="outlined"
                size="small"
                fullWidth
                value={description}
                onChange={e => setDescription(e.target.value)}
                sx={{ mb: 1 }}
              />
              <TextField
                label="Tags"
                variant="outlined"
                size="small"
                fullWidth
                value={tags}
                onChange={e => setTags(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography sx={{ fontWeight: 500, mb: 1 }}>Category</Typography>
              <Select
                value={category}
                onChange={e => setCategory(e.target.value)}
                fullWidth
                size="small"
                sx={{ mb: 1 }}
              >
                <MenuItem value="Oceanographic">Oceanographic</MenuItem>
                <MenuItem value="Fisheries">Fisheries</MenuItem>
                <MenuItem value="Geological">Geological</MenuItem>
              </Select>
            </Grid>
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Button type="submit" variant="outlined" sx={{ px: 5, py: 1.5, fontWeight: 500, borderRadius: 2 }}>
              Upload
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}