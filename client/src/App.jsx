import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';

// Placeholder components
const Home = () => (
    <div className="container" style={{ textAlign: 'center', marginTop: '20vh' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
            How Well Do You Know Me?
        </h1>
        <p style={{ marginBottom: '2rem', color: 'var(--color-text-light)' }}>
            Create a personal quiz and challenge your friends!
        </p>
        <a href="/create" className="btn btn-primary" style={{ fontSize: '1.25rem', padding: '1rem 2rem' }}>
            Create Your Quiz
        </a>
    </div>
);

import QuizConfig from './components/creator/QuizConfig';
import QuestionBuilder from './components/creator/QuestionBuilder';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateQuiz = () => {
    const [step, setStep] = useState(1);
    const [quizData, setQuizData] = useState({ creator: null, questions: [] });
    const navigate = useNavigate();

    const handleConfigSubmit = (config) => {
        setQuizData({ ...quizData, creator: config });
        setStep(2);
    };

    const handleQuestionsSubmit = async (questions) => {
        const finalData = { ...quizData.creator, questions };
        console.log('Submitting Quiz:', finalData);

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/quizzes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData),
            });
            const data = await response.json();
            if (data.id) {
                // Store creator secret if needed for dashboard in future
                localStorage.setItem(`quiz_secret_${data.id}`, data.creator_secret);
                // For now redirect to take the quiz, later dashboard
                navigate(`/dashboard/${data.id}`);
            }
        } catch (error) {
            console.error('Error creating quiz:', error);
            alert('Failed to create quiz. Please try again.');
        }
    };

    return (
        <div className="container">
            {step === 1 ? (
                <QuizConfig onNext={handleConfigSubmit} />
            ) : (
                <QuestionBuilder
                    onBack={() => setStep(1)}
                    onFinish={handleQuestionsSubmit}
                />
            )}
        </div>
    );
};
import TakeQuiz from './components/recipient/TakeQuiz';

import Dashboard from './components/dashboard/Dashboard';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/create" element={<CreateQuiz />} />
                <Route path="/quiz/:id" element={<TakeQuiz />} />
                <Route path="/dashboard/:id" element={<Dashboard />} />
            </Routes>
        </Router>
    );
}

export default App;
