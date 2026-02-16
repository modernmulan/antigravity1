const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database Setup
const dbPath = path.join(__dirname, 'quiz.db');
const db = new Database(dbPath);

// Initialize Database Table
db.exec(`
  CREATE TABLE IF NOT EXISTS quizzes (
    id TEXT PRIMARY KEY,
    creator_name TEXT,
    title TEXT,
    questions TEXT,
    creator_secret TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
  
  CREATE TABLE IF NOT EXISTS responses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    quiz_id TEXT,
    recipient_name TEXT,
    answers TEXT,
    score INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(quiz_id) REFERENCES quizzes(id)
  );
`);

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

app.post('/api/quizzes', (req, res) => {
  const { name, title, questions } = req.body;
  if (!name || !questions || questions.length < 5) {
    return res.status(400).json({ error: 'Invalid quiz data' });
  }

  const id = Math.random().toString(36).substr(2, 9);
  const creator_secret = Math.random().toString(36).substr(2, 9);

  try {
    const stmt = db.prepare('INSERT INTO quizzes (id, creator_name, title, questions, creator_secret) VALUES (?, ?, ?, ?, ?)');
    stmt.run(id, name, title, JSON.stringify(questions), creator_secret);
    res.json({ id, creator_secret });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to create quiz' });
  }
});

app.get('/api/quizzes/:id', (req, res) => {
  try {
    const stmt = db.prepare('SELECT id, creator_name, title, questions FROM quizzes WHERE id = ?');
    const quiz = stmt.get(req.params.id);

    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    const questions = JSON.parse(quiz.questions).map(q => ({
      text: q.text,
      options: q.options
    }));

    res.json({
      id: quiz.id,
      creator_name: quiz.creator_name,
      title: quiz.title,
      questions
    });
  } catch (error) {
    console.error('Error fetching quiz:', error);
    res.status(500).json({ error: 'Failed to fetch quiz' });
  }
});

app.post('/api/quizzes/:id/responses', (req, res) => {
  const { recipient_name, answers } = req.body;
  const quizId = req.params.id;

  try {
    const stmt = db.prepare('SELECT questions FROM quizzes WHERE id = ?');
    const quiz = stmt.get(quizId);

    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    const questions = JSON.parse(quiz.questions);
    let score = 0;

    questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) {
        score++;
      }
    });

    const insert = db.prepare('INSERT INTO responses (quiz_id, recipient_name, answers, score) VALUES (?, ?, ?, ?)');
    insert.run(quizId, recipient_name, JSON.stringify(answers), score);

    res.json({
      score,
      total: questions.length
    });
  } catch (error) {
    console.error('Error submitting response:', error);
    res.status(500).json({ error: 'Failed to submit response' });
  }
});

app.get('/api/quizzes/:id/results', (req, res) => {
  const quizId = req.params.id;
  // In a real app, verify creator_secret here

  try {
    const stmt = db.prepare('SELECT id, creator_name, title, questions FROM quizzes WHERE id = ?');
    const quiz = stmt.get(quizId);

    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    const responsesStmt = db.prepare('SELECT id, recipient_name, score, created_at FROM responses WHERE quiz_id = ? ORDER BY created_at DESC');
    const responses = responsesStmt.all(quizId);

    res.json({
      quiz,
      responses
    });
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../client/dist')));

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
