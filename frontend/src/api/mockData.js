// src/api/mockData.js
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';

const sampleQuizzes = [
  {
    id: 'qz1',
    title: 'HTML Basics',
    description: 'Test your knowledge on HTML tags and structure.',
    durationMinutes: 15,
    published: true,
    questions: [
      {
        id: uuidv4(),
        type: 'mcq',
        text: 'What tag is used for a paragraph?',
        choices: [
          { id: uuidv4(), text: '<p>', isCorrect: true },
          { id: uuidv4(), text: '<div>', isCorrect: false },
          { id: uuidv4(), text: '<span>', isCorrect: false },
        ],
        points: 1,
      },
      {
        id: uuidv4(),
        type: 'truefalse',
        text: 'The <head> tag displays content in the browser body.',
        choices: [
          { id: uuidv4(), text: 'True', isCorrect: false },
          { id: uuidv4(), text: 'False', isCorrect: true },
        ],
        points: 1,
      },
    ],
    createdAt: dayjs().subtract(2, 'day').toISOString(),
  },

  {
    id: 'qz2',
    title: 'JavaScript Essentials',
    description: 'Basic JS concepts and operators.',
    durationMinutes: 20,
    published: false,
    questions: [
      {
        id: uuidv4(),
        type: 'mcq',
        text: 'Which keyword declares a block-scoped variable?',
        choices: [
          { id: uuidv4(), text: 'var', isCorrect: false },
          { id: uuidv4(), text: 'let', isCorrect: true },
          { id: uuidv4(), text: 'function', isCorrect: false },
        ],
        points: 1,
      },
    ],
    createdAt: dayjs().subtract(7, 'day').toISOString(),
  },
];

export default sampleQuizzes;
