import React, { useState } from 'react';

const QuestionBuilder = ({ onBack, onFinish }) => {
    const [questions, setQuestions] = useState([]);
    const [currentQ, setCurrentQ] = useState({
        text: '',
        options: ['', '', '', ''],
        correctIndex: 0
    });

    const addQuestion = () => {
        if (currentQ.text && currentQ.options.every(o => o.trim())) {
            setQuestions([...questions, { ...currentQ }]);
            setCurrentQ({ text: '', options: ['', '', '', ''], correctIndex: 0 });
        }
    };

    const updateOption = (index, value) => {
        const newOptions = [...currentQ.options];
        newOptions[index] = value;
        setCurrentQ({ ...currentQ, options: newOptions });
    };

    const handleFinish = () => {
        if (questions.length >= 5) {
            onFinish(questions);
        } else {
            alert('Please add at least 5 questions.');
        }
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                <h2>Add Questions</h2>
                <span>{questions.length} Added</span>
            </div>

            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                <input
                    type="text"
                    placeholder="Question (e.g., What is my favorite color?)"
                    value={currentQ.text}
                    onChange={(e) => setCurrentQ({ ...currentQ, text: e.target.value })}
                    style={{ fontWeight: 'bold' }}
                />

                {currentQ.options.map((option, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', marginBottom: 'var(--spacing-sm)' }}>
                        <input
                            type="radio"
                            checked={currentQ.correctIndex === idx}
                            onChange={() => setCurrentQ({ ...currentQ, correctIndex: idx })}
                            style={{ marginRight: 'var(--spacing-sm)' }}
                        />
                        <input
                            type="text"
                            value={option}
                            onChange={(e) => updateOption(idx, e.target.value)}
                            placeholder={`Option ${idx + 1}`}
                            style={{ marginBottom: 0 }}
                        />
                    </div>
                ))}

                <button
                    className="btn btn-secondary"
                    onClick={addQuestion}
                    disabled={!currentQ.text || currentQ.options.some(o => !o.trim())}
                    style={{ width: '100%', marginTop: 'var(--spacing-md)' }}
                >
                    Add Question
                </button>
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                <button className="btn btn-secondary" onClick={onBack} style={{ flex: 1 }}>
                    Back
                </button>
                <button
                    className="btn btn-primary"
                    onClick={handleFinish}
                    disabled={questions.length < 5}
                    style={{ flex: 1 }}
                >
                    Finish & Publish ({questions.length}/5+)
                </button>
            </div>
        </div>
    );
};

export default QuestionBuilder;
