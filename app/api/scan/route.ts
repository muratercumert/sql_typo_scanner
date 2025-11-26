import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { sql } = await request.json();

        if (!sql) {
            return NextResponse.json({ error: 'SQL code is required' }, { status: 400 });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: 'GEMINI_API_KEY is not configured' }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `
      You are an expert SQL developer. Review the following SQL code for typos, syntax errors, and logical issues.
      
      If there are errors, list them clearly and provide the corrected SQL code.
      If the code is correct, simply state "The SQL code appears to be correct." and provide a brief explanation of what it does.

      SQL Code:
      \`\`\`sql
      ${sql}
      \`\`\`
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ result: text });
    } catch (error) {
        console.error('Error scanning SQL:', error);
        return NextResponse.json({ error: 'Failed to scan SQL code' }, { status: 500 });
    }
}
