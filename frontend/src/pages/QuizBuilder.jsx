// src/pages/QuizBuilder.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import QuestionEditor from '../components/QuestionEditor';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import mockQuizzes from '../api/mockData';

export default function QuizBuilder({ quizzes = [], onCreate, onUpdate }) {
  const params = useParams();
  const navigate = useNavigate();
  const editingId = params.id;

  const [quiz, setQuiz] = useState({
    id: uuidv4(),
    title: '',
    description: '',
    durationMinutes: 15,
    published: false,
    questions: [],
  });

  useEffect(() => {
    if (editingId) {
      const q = (quizzes.length ? quizzes.find((x) => x.id === editingId) : mockQuizzes.find((x) => x.id === editingId));
      if (q) setQuiz(q);
    }
  }, [editingId, quizzes]);

  const handleSave = () => {
    if (editingId) {
      onUpdate && onUpdate(quiz);
    } else {
      onCreate && onCreate(quiz);
    }
    navigate('/');
  };

  const addQuestion = () => {
    const newQ = {
      id: uuidv4(),
      type: 'mcq',
      text: 'New question',
      choices: [
        { id: uuidv4(), text: 'Option A', isCorrect: false },
        { id: uuidv4(), text: 'Option B', isCorrect: false },
      ],
      points: 1,
    };
    setQuiz((s) => ({ ...s, questions: [...s.questions, newQ] }));
  };

  const updateQuestion = (updated) => {
    setQuiz((s) => ({ ...s, questions: s.questions.map((q) => (q.id === updated.id ? updated : q)) }));
  };

  const removeQuestion = (id) => {
    setQuiz((s) => ({ ...s, questions: s.questions.filter((q) => q.id !== id) }));
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>{editingId ? 'Edit Quiz' : 'Create Quiz'}</Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Stack spacing={2}>
          <TextField label="Title" value={quiz.title} onChange={(e) => setQuiz({ ...quiz, title: e.target.value })} fullWidth />
          <TextField label="Description" value={quiz.description} onChange={(e) => setQuiz({ ...quiz, description: e.target.value })} fullWidth multiline rows={2} />
          <TextField type="number" label="Duration (minutes)" value={quiz.durationMinutes} onChange={(e) => setQuiz({ ...quiz, durationMinutes: Number(e.target.value) })} sx={{ width: 200 }} />
          <Button variant="outlined" onClick={() => setQuiz({ ...quiz, published: !quiz.published })}>
            {quiz.published ? 'Unpublish' : 'Publish'}
          </Button>
        </Stack>
      </Paper>

      <Stack spacing={2}>
        {quiz.questions.map((q) => (
          <QuestionEditor key={q.id} question={q} onChange={updateQuestion} onRemove={() => removeQuestion(q.id)} />
        ))}
      </Stack>

      <Box sx={{ mt: 2 }}>
        <Button variant="contained" onClick={addQuestion} sx={{ mr: 1 }}>+ Add Question</Button>
        <Button variant="contained" color="success" onClick={handleSave}>Save Quiz</Button>
      </Box>
    </Box>
  );
}
