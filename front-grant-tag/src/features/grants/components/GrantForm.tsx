import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createGrant } from '../state/grantsSlice';
import { TextField, Button, Box, Typography, Paper } from '@mui/material';
import type { AppDispatch } from '../../../state/store';

export const GrantForm = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && description) {
      const id = Date.now().toString(); // Simple ID generation
      dispatch(createGrant({ id, grant_name: name, grant_description: description }));
      setName('');
      setDescription('');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, maxWidth: 600, mx: 'auto', mt: 4 }}>
      <Typography variant="h5" gutterBottom align="center" sx={{ mb: 3 }}>
        Create New Grant
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

        <TextField
          label="Grant Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          fullWidth
        />
        <TextField
          label="Grant Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          multiline
          rows={4}
          fullWidth
        />
        <Button type="submit" variant="contained" color="primary" size="large">
          Create & Analyze Tags
        </Button>
      </Box>
    </Paper>
  );
};
