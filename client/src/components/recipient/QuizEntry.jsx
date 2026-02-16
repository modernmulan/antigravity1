import React, { useState } from 'react';

const QuizEntry = ({ creatorName, onStart }) => {
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onStart(name.trim());
        }
    };

    return (
        <div className="card" style={{ textAlign: 'center' }}>
            <h2 style={{ marginBottom: 'var(--spacing-md)' }}>How Well Do You Know {creatorName}?</h2>
            <p style={{ marginBottom: 'var(--spacing-lg)', color: 'var(--color-text-light)' }}>
                {creatorName} wants to see how much you really know!
            </p>

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label htmlFor="recipientName" style={{ display: 'block', marginBottom: 'var(--spacing-sm)', textAlign: 'left', fontWeight: 'bold' }}>
                        What's your name?
                    </label>
                    <input
                        id="recipientName"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        required
                        maxLength={50}
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.25rem' }}>
                    Start Quiz
                </button>
            </form>
        </div>
    );
};

export default QuizEntry;
