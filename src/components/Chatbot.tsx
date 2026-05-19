import { useCallback, useEffect, useRef, useState } from 'react';
import { buildSystemPrompt, type MapChatContext } from '../lib/chatSystemPrompt';
import { sendChatMessage, type ChatMessage } from '../services/chatApi';
import { places } from '../data/places';
import { DEVELOPER } from '../data/developerContext';
import { ChatMessageContent } from './ChatMessageContent';

interface ChatbotProps {
  mapContext: MapChatContext;
}

const QUICK_PROMPTS = [
  'What countries are on this map?',
  'List Raminder\'s AI projects',
  'Show hospital management demo link',
  'Tell me about the developer',
];

export function Chatbot({ mapContext }: ChatbotProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    });
  }, []);

  useEffect(() => {
    if (open) scrollToBottom();
  }, [open, messages, scrollToBottom]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      setError(null);
      const userMsg: ChatMessage = { role: 'user', content: trimmed };
      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setInput('');
      setLoading(true);

      try {
        const systemPrompt = buildSystemPrompt(mapContext, places);
        const apiMessages: ChatMessage[] = [
          { role: 'system', content: systemPrompt },
          ...nextMessages,
        ];
        const reply = await sendChatMessage(apiMessages);
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    },
    [loading, messages, mapContext],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close chat backdrop"
          className="fixed inset-0 z-[1150] bg-black/20 lg:bg-transparent"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed z-[1200] flex flex-col transition-all duration-200 ${
          open
            ? 'bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-3 left-3 h-[min(70dvh,520px)] sm:left-auto sm:w-[min(400px,calc(100vw-1.5rem))] lg:bottom-6 lg:right-6'
            : 'bottom-[calc(4.5rem+env(safe-area-inset-bottom))] right-4 lg:bottom-6 lg:right-6'
        }`}
      >
        {open && (
          <div
            role="dialog"
            aria-label="AI chat assistant"
            className="candy-panel flex h-full flex-col overflow-hidden rounded-3xl border-2 border-surface-2 shadow-[0_12px_48px_rgba(255,107,157,0.35)]"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-surface-2 bg-accent-soft/40 px-4 py-3">
              <h3 className="m-0 text-sm font-semibold text-text">🍬 Candy AI Guide</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="flex size-9 items-center justify-center rounded-full bg-surface-2 text-lg text-text hover:bg-bg"
              >
                ×
              </button>
            </header>

            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-3"
            >
              {messages.length === 0 && (
                <div className="rounded-lg bg-bg/80 p-3 text-xs text-muted">
                  <p className="m-0">
                    Hi! I can help with countries on the map, travel suggestions, and questions
                    about developer{' '}
                    <strong className="text-text">{DEVELOPER.name}</strong>.
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void send(q)}
                        className="rounded-full border border-surface-2 bg-surface px-2.5 py-1 text-[0.65rem] text-text hover:border-accent"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-accent text-white'
                        : 'border border-surface-2 bg-bg text-text'
                    } ${m.role === 'assistant' ? 'min-w-[min(100%,280px)]' : ''}`}
                  >
                    {m.role === 'assistant' ? (
                      <ChatMessageContent content={m.content} />
                    ) : (
                      <p className="m-0 whitespace-pre-wrap">{m.content}</p>
                    )}
                  </div>
                </div>
              ))}

              {loading && (
                <p className="text-center text-xs text-muted">Thinking…</p>
              )}

              {error && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  {error}
                </p>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-surface-2 p-3"
            >
              <div className="flex gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  rows={2}
                  placeholder="Ask about a country, place, or anything…"
                  disabled={loading}
                  className="min-h-[2.75rem] flex-1 resize-none rounded-xl border border-surface-2 bg-bg px-3 py-2 text-sm text-text placeholder:text-muted focus:outline-2 focus:outline-accent disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex shrink-0 items-center justify-center self-end rounded-xl bg-accent px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close AI chat' : 'Open AI chat'}
          aria-expanded={open}
          className={`ml-auto flex size-14 items-center justify-center rounded-full border-2 border-white/60 bg-gradient-to-br from-accent to-accent-soft text-2xl shadow-[0_4px_24px_rgba(255,107,157,0.55)] transition-transform hover:scale-105 active:scale-95 ${
            open ? 'rotate-0' : ''
          }`}
        >
          {open ? '✕' : '🍬'}
        </button>
      </div>
    </>
  );
}
