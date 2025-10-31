// src/components/QuizCard.jsx
import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function QuizCard({ quiz, onDelete }) {
  const navigate = useNavigate();

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h6">{quiz.title}</Typography>
          <Chip label={quiz.published ? 'Published' : 'Draft'} size="small" />
        </Stack>
        <Typography variant="body2">{quiz.description}</Typography>
        <Typography variant="caption" display="block" sx={{ mt: 1 }}>
          {quiz.questions.length} questions • {quiz.durationMinutes} min
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => navigate(`/builder/${quiz.id}`)}>Edit</Button>
        <Button size="small" onClick={() => navigate(`/take/${quiz.id}`)}>Take</Button>
        <Button size="small" color="error" onClick={() => onDelete(quiz.id)}>Delete</Button>
      </CardActions>
    </Card>
  );
}
