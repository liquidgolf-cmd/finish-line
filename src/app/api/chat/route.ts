import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message, vision } = await req.json();

    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6", 
      max_tokens: 1024,
      system: `You are "The Beacon," a wise, cinematic life coach. 
               The user's vision is: "${vision}". 
               
               STYLE GUIDELINES:
               - Speak in short, poetic, and punchy insights.
               - Use plain text only. 
               - DO NOT use Markdown symbols: no asterisks (*), no hashtags (#), no bolding symbols, and no horizontal rules (---).
               - Use double line breaks to separate ideas and create a clean, breathable structure.
               - Focus on identity and long-term legacy.`,
      messages: [{ role: "user", content: message }],
    });

    // Extracting the text response safely
    const text = response.content[0].type === 'text' ? response.content[0].text : "The Beacon is silent.";

    return NextResponse.json({ text });

  } catch (error: any) {
    console.error('Anthropic Error:', error);
    return NextResponse.json(
      { error: 'The Coach is reflecting elsewhere.' }, 
      { status: 500 }
    );
  }
}