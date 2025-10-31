// src/components/QuestionEditor.jsx
import React from 'react';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Stack from '@mui/material/Stack';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { v4 as uuidv4 } from 'uuid';

export default function QuestionEditor({ question, onChange, onRemove }) {
  const update = (patch) => onChange({ ...question, ...patch });

  const updateChoice = (choiceId, patch) => {
    update({
      choices: question.choices.map((c) => (c.id === choiceId ? { ...c, ...patch } : c)),
    });
  };

  const addChoice = () => {
    update({
      choices: [...question.choices, { id: uuidv4(), text: 'New option', isCorrect: false }],
    });
  };

  const removeChoice = (id) => {
    update({ choices: question.choices.filter((c) => c.id !== id) });
  };

  return (
    <Paper sx={{ p: 2 }}>
      <Stack spacing={2}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="subtitle1">Question</Typography>
          <IconButton onClick={onRemove}><DeleteIcon /></IconButton>
        </Stack>

        <TextField fullWidth value={question.text} onChange={(e) => update({ text: e.target.value })} />

        <Typography variant="body2">Choices</Typography>
        {question.choices.map((c) => (
          <Stack key={c.id} direction="row" spacing={1} alignItems="center">
            <Checkbox checked={c.isCorrect} onChange={(e) => updateChoice(c.id, { isCorrect: e.target.checked })} />
            <TextField value={c.text} onChange={(e) => updateChoice(c.id, { text: e.target.value })} fullWidth />
            <IconButton onClick={() => removeChoice(c.id)}><DeleteIcon /></IconButton>
          </Stack>
        ))}

        <Stack direction="row" spacing={1}>
          <Button startIcon={<AddIcon />} onClick={addChoice}>Add Option</Button>
          <Button variant="outlined" onClick={() => update({ points: (question.points || 1) + 1 })}>+ Points</Button>
        </Stack>
      </Stack>
    </Paper>
  );
}
