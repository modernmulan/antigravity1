import React from 'react';

const QuestionCard = ({ question, currentNum, totalNum, onAnswer }) => {
    return (
        <div className="card">
            <div style={{ marginBottom: 'var(--spacing-md)', fontSize: '0.875rem', color: 'var(--color-text-light)', fontWeight: 'bold' }}>
                QUESTION {currentNum} OF {totalNum}
            </div>

            <h2 style={{ marginBottom: 'var(--spacing-lg)', fontSize: '1.5rem' }}>
                {question.text}
            </h2>

            <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
                {question.options.map((option, idx) => (
                    <button
                        key={idx}
                        className="btn btn-secondary"
                        onClick={() => onAnswer(idx)}
                        style={{
                            justifyContent: 'flex-start',
                            padding: '1rem',
                            textAlign: 'left',
                            fontSize: '1.125rem'
                        }}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default QuestionCard;
