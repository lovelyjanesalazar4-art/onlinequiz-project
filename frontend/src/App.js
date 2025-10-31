// src/App.jsx
import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Box from '@mui/material/Box';
import Dashboard from './pages/Dashboard';
import QuizBuilder from './pages/QuizBuilder';
import TakeQuiz from './pages/TakeQuiz';
import Results from './pages/Results';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import mockQuizzes from './api/mockData';

export default function App() {
  const [quizzes, setQuizzes] = useState(mockQuizzes);

  const updateQuiz = (updated) => {
    setQuizzes((prev) => prev.map((q) => (q.id === updated.id ? updated : q)));
  };

  const createQuiz = (newQuiz) => {
    setQuizzes((prev) => [newQuiz, ...prev]);
  };

  const deleteQuiz = (id) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Header />
      <Sidebar />
      <Box component="main" sx={{ flex: 1, p: 3 }}>
        <Routes>
          <Route path="/" element={<Dashboard quizzes={quizzes} onDelete={deleteQuiz} />} />
          <Route path="/builder" element={<QuizBuilder onCreate={createQuiz} onUpdate={updateQuiz} />} />
          <Route path="/builder/:id" element={<QuizBuilder quizzes={quizzes} onUpdate={updateQuiz} />} />
          <Route path="/take/:id" element={<TakeQuiz quizzes={quizzes} />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </Box>
    </Box>
  );
}
