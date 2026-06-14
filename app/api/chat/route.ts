import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { getSystemPrompt } from '@/lib/systemPrompt';

// Tipos para el historial de chat que llega desde el frontend
interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Falta configurar GEMINI_API_KEY en el servidor.' },
        { status: 500 }
      );
    }

    const body = await req.json();
    const messages: ChatMessage[] = body.messages || [];

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'No se ha recibido ningún mensaje.' },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: getSystemPrompt(),
    });

    // El último mensaje es el del usuario actual; el resto es historial
    const lastMessage = messages[messages.length - 1];
    let historySource = messages.slice(0, -1);

    // Gemini exige que el historial empiece con role 'user'. El primer
    // mensaje de la conversación es el saludo de bienvenida del bot
    // (role 'model'), así que lo descartamos del historial enviado a la API.
    const firstUserIndex = historySource.findIndex((m) => m.role === 'user');
    historySource =
      firstUserIndex === -1 ? [] : historySource.slice(firstUserIndex);

    const history = historySource.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    }));

    const chat = model.startChat({
      history,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 2048,
      },
    });

    const result = await chat.sendMessage(lastMessage.text);
    const responseText = result.response.text();

    return NextResponse.json({ text: responseText });
  } catch (err: any) {
    console.error('Error en /api/chat:', err);
    return NextResponse.json(
      { error: 'Error al contactar con el modelo. Inténtalo de nuevo.' },
      { status: 500 }
    );
  }
}
