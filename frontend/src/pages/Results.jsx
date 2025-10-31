// src/pages/Results.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <Typography>No result available</Typography>;

  return (
    <Box>
      <Typography variant="h4">Results — {state.quizTitle}</Typography>
      <Typography variant="h5" sx={{ mt: 2 }}>{state.score} / {state.total}</Typography>

      <Box sx={{ mt: 2 }}>
        <Button variant="contained" onClick={() => navigate('/')}>Back to Dashboard</Button>
      </Box>
    </Box>
  );
}
