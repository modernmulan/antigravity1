import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const Dashboard = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        // In a real app, we would send the creator_secret here for auth
        fetch(`${import.meta.env.VITE_API_URL || ''}/api/quizzes/${id}/results`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to load results');
                return res.json();
            })
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    const copyLink = () => {
        const url = `${window.location.origin}/quiz/${id}`;
        navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (loading) return <div className="container">Loading dashboard...</div>;
    if (error) return <div className="container">Error: {error}</div>;
    if (!data) return <div className="container">No data found</div>;

    const { quiz, responses } = data;
    const avgScore = responses.length
        ? Math.round(responses.reduce((acc, curr) => acc + curr.score, 0) / responses.length * 10) / 10
        : 0;

    return (
        <div className="container">
            <div className="card" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>{quiz.title}</h2>
                <p style={{ color: 'var(--color-text-light)', marginBottom: 'var(--spacing-md)' }}>
                    Created by {quiz.creator_name}
                </p>

                <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                    <button onClick={copyLink} className="btn btn-primary" style={{ flex: 1 }}>
                        {copied ? 'Copied!' : 'Copy Quiz Link'}
                    </button>
                    <Link to={`/quiz/${id}`} className="btn btn-secondary" style={{ flex: 1, textAlign: 'center' }}>
                        View Quiz
                    </Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', textAlign: 'center' }}>
                    <div style={{ background: 'var(--color-background)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{responses.length}</div>
                        <div style={{ fontSize: '0.875rem' }}>Responses</div>
                    </div>
                    <div style={{ background: 'var(--color-background)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{avgScore} / {JSON.parse(quiz.questions).length}</div>
                        <div style={{ fontSize: '0.875rem' }}>Avg Score</div>
                    </div>
                </div>
            </div>

            <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Recent Results</h3>

            <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
                {responses.length === 0 ? (
                    <p style={{ color: 'var(--color-text-light)', textAlign: 'center' }}>No responses yet. Share your quiz!</p>
                ) : (
                    responses.map((resp) => (
                        <div key={resp.id} className="card" style={{ padding: 'var(--spacing-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontWeight: 'bold' }}>{resp.recipient_name}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                                    {new Date(resp.created_at).toLocaleDateString()}
                                </div>
                            </div>
                            <div style={{
                                background: 'var(--color-primary)',
                                color: 'white',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '999px',
                                fontWeight: 'bold'
                            }}>
                                {Math.round((resp.score / JSON.parse(quiz.questions).length) * 100)}%
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
