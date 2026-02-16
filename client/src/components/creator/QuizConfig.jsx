import React, { useState } from 'react';

const QuizConfig = ({ onNext }) => {
    const [name, setName] = useState('');
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onNext({ name, title: title || `How Well Do You Know ${name}?` });
        }
    };

    return (
        <div className="card">
            <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Start Your Quiz</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 'var(--spacing-md)' }}>
                    <label htmlFor="creatorName" style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 'bold' }}>
                        Your Name*
                    </label>
                    <input
                        id="creatorName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Alex"
                        required
                        maxLength={50}
                    />
                </div>

                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <label htmlFor="quizTitle" style={{ display: 'block', marginBottom: 'var(--spacing-sm)', fontWeight: 'bold' }}>
                        Quiz Title (Optional)
                    </label>
                    <input
                        id="quizTitle"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={`e.g., How Well Do You Know ${name || 'Me'}?`}
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Next: Add Questions
                </button>
            </form>
        </div>
    );
};

export default QuizConfig;
