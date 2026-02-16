import React from 'react';
import { Link } from 'react-router-dom';

const Results = ({ score, total, creatorName }) => {
    const percentage = Math.round((score / total) * 100);

    let message = "Room for Improvement";
    if (percentage === 100) message = "Best Friend Status! 🌟";
    else if (percentage >= 80) message = "Wow! You really know them! 💖";
    else if (percentage >= 60) message = "Pretty good! 👍";
    else if (percentage >= 40) message = "Getting there... 🤔";

    return (
        <div className="card" style={{ textAlign: 'center' }}>
            <h2 style={{ marginBottom: 'var(--spacing-md)' }}>Quiz Complete!</h2>

            <div style={{
                fontSize: '4rem',
                fontWeight: 'bold',
                color: 'var(--color-primary)',
                marginBottom: 'var(--spacing-sm)'
            }}>
                {percentage}%
            </div>

            <p style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-lg)', fontWeight: 'bold' }}>
                You got {score} out of {total} correct!
            </p>

            <p style={{
                fontSize: '1.5rem',
                fontStyle: 'italic',
                color: 'var(--color-secondary)',
                marginBottom: 'var(--spacing-xl)'
            }}>
                "{message}"
            </p>

            <div style={{ padding: 'var(--spacing-lg)', background: 'var(--color-background)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-xl)' }}>
                <p style={{ marginBottom: 'var(--spacing-sm)' }}>Want to see how well YOUR friends know you?</p>
                <Link to="/create" className="btn btn-primary">
                    Create Your Own Quiz
                </Link>
            </div>
        </div>
    );
};

export default Results;
