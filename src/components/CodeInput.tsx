interface Props {
    value: string;
    onChange: (value: string) => void;
}

export default function CodeInput({ value, onChange }: Props) {
    return (
        <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste your code here..."
            style={{
                width: '100%',
                height: '300px',
                padding: '12px',
                fontFamily: 'monospace',
                fontSize: '14px',
                border: '2px solid #ddd',
                borderRadius: '8px'
            }}
        />
    );
}