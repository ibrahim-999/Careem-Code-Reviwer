import Anthropic from '@anthropic-ai/sdk';
import { ReviewResult } from '../types/index';

const client = new Anthropic({
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || '',
    dangerouslyAllowBrowser: true
});

export async function reviewCode(code: string): Promise<ReviewResult> {
    const message = await client.messages.create({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        messages: [{
            role: 'user',
            content: `You are a senior code reviewer. Analyze this code and provide ONLY a JSON response with no other text:
{
  "positive": "one positive aspect",
  "improvements": ["improvement 1", "improvement 2", "improvement 3"]
}

Code:
${code}`
        }]
    });

    const text = message.content[0].type === 'text' ? message.content[0].text : '{}';
    const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    return JSON.parse(cleanText);
}