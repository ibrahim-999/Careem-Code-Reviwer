import { useState } from 'react';
import CodeInput from './components/CodeInput';
import ReviewResults from './components/ReviewResults';
import { reviewCode } from './services/claudeApi';
import { ReviewResult } from './types/index';

export default function App() {
    const [code, setCode] = useState('');
    const [result, setResult] = useState<ReviewResult | null>(null);
    const [loading, setLoading] = useState(false);

    const handleReview = async () => {
        if (!code.trim()) return;
        setLoading(true);
        try {
            const review = await reviewCode(code);
            setResult(review);
        } catch (error) {
            alert('Error reviewing code');
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '20px' }}>
            <h1 style={{ marginBottom: '20px' }}>AI Code Review Assistant</h1>
            <CodeInput value={code} onChange={setCode} />
            <button
                onClick={handleReview}
                disabled={loading || !code.trim()}
                style={{
                    marginTop: '16px',
                    padding: '12px 24px',
                    background: '#007bff',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '16px'
                }}
            >
                {loading ? 'Analyzing...' : 'Review Code'}
            </button>
            <ReviewResults result={result} loading={loading} />
        </div>
    );
}