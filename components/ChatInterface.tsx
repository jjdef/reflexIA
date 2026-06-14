'use client';

import { useState, useRef, useEffect } from 'react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  role: 'model',
  text:
    'Hola, soy ReflexIA. Este es un espacio confidencial para reflexionar sobre alguna situación reciente de tu práctica que te haya generado dudas, sorpresa o un resultado inesperado.\n\nAntes de empezar: ¿es la primera vez que trabajas con un análisis de incidente crítico, o ya conoces la dinámica de análisis anteriores?',
};

const DRAFT_MARKER = '--- BORRADOR PARA TU PLANTILLA DE INCIDENTE CRÍTICO ---';
const DRAFT_END_MARKER = '--- FIN DEL BORRADOR ---';

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [draftText, setDraftText] = useState<string | null>(null);
  const [residentName, setResidentName] = useState('');
  const [generatingReport, setGeneratingReport] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [messages, loading]);

  function extractDraft(text: string): string | null {
    if (text.includes(DRAFT_MARKER) && text.includes(DRAFT_END_MARKER)) {
      const start = text.indexOf(DRAFT_MARKER);
      const end = text.indexOf(DRAFT_END_MARKER) + DRAFT_END_MARKER.length;
      return text.slice(start, end);
    }
    return null;
  }

  async function sendMessage(textOverride?: string) {
    const textToSend = (textOverride ?? input).trim();
    if (!textToSend || loading) return;

    const userMessage: ChatMessage = { role: 'user', text: textToSend };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Error desconocido');
      }

      const modelMessage: ChatMessage = { role: 'model', text: data.text };
      setMessages((prev) => [...prev, modelMessage]);

      const draft = extractDraft(data.text);
      if (draft) {
        setDraftText(draft);
      }
    } catch (err: any) {
      setError(
        'No se ha podido contactar con el asistente. Por favor, inténtalo de nuevo en unos segundos.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  async function downloadReport() {
    if (!draftText) return;
    setGeneratingReport(true);
    setError(null);

    try {
      const today = new Date().toLocaleDateString('es-ES');
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draft: draftText,
          residentName,
          date: today,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Error al generar el documento');
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'incidente_critico.docx';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError('No se ha podido generar el documento. Inténtalo de nuevo.');
    } finally {
      setGeneratingReport(false);
    }
  }

  return (
    <div className="flex flex-col h-screen max-w-3xl mx-auto bg-white shadow-sm">
      {/* Cabecera */}
      <header className="border-b border-brand-100 px-4 py-3 bg-brand-700 text-white">
        <h1 className="text-lg font-semibold">ReflexIA</h1>
        <p className="text-xs text-brand-100">
          Análisis de Incidentes Críticos · UDMSM-IB
        </p>
      </header>

      {/* Mensajes */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2 whitespace-pre-wrap text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-brand-500 text-white rounded-br-sm'
                  : 'bg-brand-50 text-brand-900 rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-brand-50 px-4 py-2 text-sm text-brand-700">
              ReflexIA está escribiendo…
            </div>
          </div>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </div>
        )}
      </div>

      {/* Panel de descarga del informe, aparece cuando hay borrador */}
      {draftText && (
        <div className="border-t border-brand-100 bg-brand-50 px-4 py-3 space-y-2">
          <p className="text-sm text-brand-900 font-medium">
            Tu borrador está listo. Puedes descargarlo como documento Word para
            tu portafolio.
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Tu nombre (opcional, para el documento)"
              value={residentName}
              onChange={(e) => setResidentName(e.target.value)}
              className="flex-1 rounded-lg border border-brand-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
            />
            <button
              onClick={downloadReport}
              disabled={generatingReport}
              className="rounded-lg bg-brand-600 text-white px-4 py-2 text-sm font-medium hover:bg-brand-700 disabled:opacity-50 transition-colors"
            >
              {generatingReport ? 'Generando…' : 'Descargar documento (.docx)'}
            </button>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-brand-100 px-4 py-3 bg-white">
        <div className="flex gap-2 items-end">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu mensaje… (Enter para enviar, Shift+Enter para salto de línea)"
            rows={2}
            className="flex-1 resize-none rounded-xl border border-brand-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
          />
          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            className="rounded-xl bg-brand-600 text-white px-4 py-2 text-sm font-medium hover:bg-brand-700 disabled:opacity-50 transition-colors h-fit"
          >
            Enviar
          </button>
        </div>
        <p className="mt-2 text-[11px] text-gray-400 text-center">
          No incluyas datos identificables de pacientes. Esta herramienta es un
          apoyo para la reflexión y no sustituye la supervisión de tu tutor/a.
        </p>
      </div>
    </div>
  );
}
