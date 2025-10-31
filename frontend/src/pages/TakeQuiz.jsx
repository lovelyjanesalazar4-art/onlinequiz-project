// src/pages/TakeQuiz.jsx
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import LinearProgress from '@mui/material/LinearProgress';
import dayjs from 'dayjs';

export default function TakeQuiz({ quizzes = [] }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const quiz = (quizzes || []).find((q) => q.id === id);

  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState((quiz?.durationMinutes || 15) * 60); // seconds

  useEffect(() => {
    if (!quiz) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          // auto-submit
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [quiz]);

  if (!quiz) return <Typography>Quiz not found</Typography>;

  const handleSelect = (questionId, choiceId) => {
    setAnswers((a) => ({ ...a, [questionId]: choiceId }));
  };

  const computeScore = () => {
    let score = 0;
    quiz.questions.forEach((q) => {
      const selected = answers[q.id];
      if (!selected) return;
      const chosen = q.choices.find((c) => c.id === selected);
      if (chosen?.isCorrect) score += (q.points || 1);
    });
    return score;
  };

  const handleSubmit = () => {
    const score = computeScore();
    // For now we navigate to a minimal results page, passing via state
    navigate('/results', { state: { score, total: quiz.questions.reduce((s, q) => s + (q.points || 1), 0), quizTitle: quiz.title } });
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const pct = ((quiz.durationMinutes * 60 - timeLeft) / (quiz.durationMinutes * 60)) * 100;

  return (
    <Box>
      <Typography variant="h4" gutterBottom>{quiz.title}</Typography>
      <Typography variant="subtitle1">{quiz.description}</Typography>
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography>Time left: {minutes}:{String(seconds).padStart(2, '0')}</Typography>
        <LinearProgress variant="determinate" value={pct} sx={{ my: 1 }} />
      </Paper>

      <Box sx={{ mt: 2 }}>
        {quiz.questions.map((q, idx) => (
          <Paper key={q.id} sx={{ p: 2, mb: 2 }}>
            <Typography variant="subtitle1">{idx + 1}. {q.text}</Typography>
            <RadioGroup value={answers[q.id] || ''} onChange={(e) => handleSelect(q.id, e.target.value)}>
              {q.choices.map((c) => (
                <FormControlLabel key={c.id} value={c.id} control={<Radio />} label={c.text} />
              ))}
            </RadioGroup>
          </Paper>
        ))}
      </Box>

      <Box sx={{ mt: 2 }}>
        <Button variant="contained" color="success" onClick={handleSubmit}>Submit</Button>
      </Box>
    </Box>
  );
}
