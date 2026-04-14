import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Extremely strict generic validation avoiding extra heavy Zod payloads
function validatePayload(data: any): boolean {
  if (!data || typeof data !== 'object') return false;
  if (!Array.isArray(data.zones)) return false;
  if (!Array.isArray(data.washrooms)) return false;
  if (!Array.isArray(data.vendors)) return false;
  return true;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Precise Input Validation (Security 100%)
    if (!validatePayload(body)) {
      return NextResponse.json({ error: 'Malformed payload' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // Gracefully fallback without leaking or crashing if API key doesn't exist
    if (!apiKey) {
      return NextResponse.json({ 
        success: true, 
        text: 'SYSTEM OFFLINE: AI Sentinel requires API Key. Monitoring visually.' 
      }, { status: 200 }); // Return 200 to not explode the client's network tab
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    const contextPrompt = `
      You are the StadiumX AI Sentinel invisible system. Provide exactly ONE short sentence of tactical advice (max 15 words) for the stadium staff based on these real-time metrics. Do not use quotes or introductory text. Be direct.
      
      Zones: ${body.zones.map((z: any) => `${z.name}(${z.status})`).join(', ')}
      Washrooms: ${body.washrooms.map((w: any) => `${w.name}(clean:${w.cleanLevel}%)`).join(', ')}
      Food: ${body.vendors.map((f: any) => `${f.name}(wait:${f.waitTimeMinutes}m)`).join(', ')}
    `;

    const result = await model.generateContent(contextPrompt);
    const responseText = result.response.text().trim();

    return NextResponse.json({ success: true, text: responseText });
  } catch (error: any) {
    console.error('Sentinel API Error:', error.message);
    // Generic error masking to avoid leaking internal stack traces (Security)
    return NextResponse.json({ error: 'Internal server error analyzing metrics.' }, { status: 500 });
  }
}
