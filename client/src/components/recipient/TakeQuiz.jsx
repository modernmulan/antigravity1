import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import QuizEntry from './QuizEntry';
import QuestionCard from './QuestionCard';
import Results from './Results';

const TakeQuiz = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quiz, setQuiz] = useState(null);

    const [recipientName, setRecipientName] = useState('');
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [answers, setAnswers] = useState([]); // Array of selected option indices
    const [result, setResult] = useState(null);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL || ''}/api/quizzes/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Quiz not found');
                return res.json();
            })
            .then(data => {
                setQuiz(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    const handleStart = (name) => {
        setRecipientName(name);
    };

    const handleAnswer = (optionIndex) => {
        const newAnswers = [...answers, optionIndex];
        setAnswers(newAnswers);

        if (currentQIndex < quiz.questions.length - 1) {
            setCurrentQIndex(currentQIndex + 1);
        } else {
            submitQuiz(newAnswers);
        }
    };

    const submitQuiz = async (finalAnswers) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/quizzes/${id}/responses`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    recipient_name: recipientName,
                    answers: finalAnswers
                }),
            });
            const data = await response.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            alert('Failed to submit results');
        }
    };

    if (loading) return <div className="container">Loading...</div>;
    if (error) return <div className="container">Error: {error}</div>;
    if (!quiz) return <div className="container">Quiz not found</div>;

    if (result) {
        return (
            <div className="container">
                <Results
                    score={result.score}
                    total={quiz.questions.length}
                    creatorName={quiz.creator_name}
                />
            </div>
        );
    }

    if (!recipientName) {
        return (
            <div className="container">
                <QuizEntry creatorName={quiz.creator_name} onStart={handleStart} />
            </div>
        );
    }

    const currentQuestion = quiz.questions[currentQIndex];

    return (
        <div className="container">
            <QuestionCard
                question={currentQuestion}
                currentNum={currentQIndex + 1}
                totalNum={quiz.questions.length}
                onAnswer={handleAnswer}
            />
        </div>
    );
};

export default TakeQuiz;
