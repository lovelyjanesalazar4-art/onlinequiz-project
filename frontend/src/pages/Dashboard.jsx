// src/pages/Dashboard.jsx
import React from 'react';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import QuizCard from '../components/QuizCard';
import Button from '@mui/material/Button';
import { Link as RouterLink } from 'react-router-dom';

export default function Dashboard({ quizzes = [], onDelete }) {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>Quizzes</Typography>
      <Button component={RouterLink} to="/builder" variant="contained" sx={{ mb: 2 }}>
        + New Quiz
      </Button>

      <Grid container spacing={2}>
        {quizzes.map((q) => (
          <Grid item key={q.id} xs={12} md={6} lg={4}>
            <QuizCard quiz={q} onDelete={onDelete} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
