# How Well Do You Know Me? 🎯

A fun, interactive personality quiz platform where users create custom quizzes about themselves and share them with friends.

## Features

- **Creator Flow**: Build personalized quizzes with multiple-choice questions
- **Recipient Flow**: Take quizzes and see instant results
- **Dashboard**: View statistics and see who knows you best
- **Mobile-First Design**: Responsive and beautiful on all devices

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: SQLite (better-sqlite3)
- **Styling**: Vanilla CSS with CSS Variables

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm run install-all

# Run in development mode (starts both client and server)
npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

### Build for Production

```bash
npm run build
npm start
```

## Deployment

See [DEPLOY.md](DEPLOY.md) for detailed deployment instructions.

## Project Structure

```
/client       - React frontend
/server       - Express backend
/server/quiz.db - SQLite database (auto-created)
```

## License

MIT
