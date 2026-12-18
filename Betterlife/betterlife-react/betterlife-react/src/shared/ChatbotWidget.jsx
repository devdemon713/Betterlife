import { useState, useRef } from 'react';
import { api } from '../core/api';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I can help with general questions about using BetterLife. I cannot access your personal records or provide medical advice.' }
  ]);
  const scrollRef = useRef(null);

  const isLoggedIn = !!localStorage.getItem('token');

  const scrollToBottom = () => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  };

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setMessages(prev => [...prev, { role: 'user', text }]);
    setInput('');
    setSending(true);
    setTimeout(scrollToBottom, 0);
    try {
      const res = await api.post('/chat/gemini', { message: text });
      const reply = (res?.reply ?? '').trim() || 'Sorry, I did not get a response.';
      setMessages(prev => [...prev, { role: 'bot', text: reply }]);
    } catch (err) {
      const message = err?.error?.message || 'Chat failed. Make sure you are logged in and the server has GEMINI_API_KEY.';
      setMessages(prev => [...prev, { role: 'bot', text: message }]);
    } finally {
      setSending(false);
      setTimeout(scrollToBottom, 0);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  if (!isLoggedIn) return null;

  return (
    <>
      <button
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 border border-emerald-400/30 flex items-center justify-center"
        onClick={() => setOpen(v => !v)}
        aria-label="Open chatbot"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M4 6.5C4 5.12 5.12 4 6.5 4h11C18.88 4 20 5.12 20 6.5v7c0 1.38-1.12 2.5-2.5 2.5H10l-4.5 3v-3H6.5C5.12 16 4 14.88 4 13.5v-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8 8h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M8 11.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div className="fixed bottom-24 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[92vw] max-w-sm rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500"></div>
              <div className="text-sm font-semibold text-white">Assistant</div>
            </div>
            <button className="text-slate-300 hover:text-white" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div ref={scrollRef} className="px-4 py-3 max-h-80 overflow-y-auto space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}>
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${m.role === 'user' ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-slate-100'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {sending && <div className="text-xs text-slate-300">Thinking…</div>}
          </div>

          <div className="p-3 border-t border-white/10">
            <div className="flex gap-2 items-end">
              <textarea
                className="flex-1 resize-none rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-sm outline-none focus:border-emerald-500/60 text-white"
                rows={2}
                placeholder="Type a message…"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKeyDown}
              />
              <button
                className="h-10 px-4 rounded-xl bg-emerald-500 text-slate-950 font-semibold disabled:opacity-50"
                onClick={send}
                disabled={sending || !input.trim()}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
