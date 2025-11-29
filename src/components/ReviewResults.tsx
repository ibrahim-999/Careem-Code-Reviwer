import { ReviewResult } from '../types/index';

interface Props {
    result: ReviewResult | null;
    loading: boolean;
}

export default function ReviewResults({ result, loading }: Props) {
    if (loading) return <p>Analyzing code...</p>;
    if (!result) return null;

    return (
        <div style={{ marginTop: '20px' }}>
            <div style={{ padding: '16px', background: '#d4edda', borderRadius: '8px', marginBottom: '12px', color: '#155724' }}>
                <strong>Positive:</strong> {result.positive}
            </div>
            {result.improvements.map((imp, i) => (
                <div key={i} style={{ padding: '16px', background: '#fff3cd', borderRadius: '8px', marginBottom: '8px', color: '#856404' }}>
                    <strong>Improvement {i + 1}:</strong> {imp}
                </div>
            ))}
        </div>
    );
}