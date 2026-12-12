import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send, Bot, Sparkles, RotateCcw, Ticket, ChevronRight, Zap, Brain,
  MessageCircleHeart, ShieldAlert, CheckCircle2, X, Info, Layers, Tag,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { botKnowledge, fallbackReply, quickReplies } from '../../data/mock';
import { Badge } from '../../components/ui';

let msgId = 0;
const uid = () => `m${++msgId}`;

function matchIntent(text) {
  const t = text.toLowerCase();
  let best = null, bestScore = 0;
  for (const k of botKnowledge) {
    let score = 0;
    for (const kw of k.keywords) if (t.includes(kw)) score += kw.length > 4 ? 2 : 1;
    if (score > bestScore) { bestScore = score; best = k; }
  }
  return bestScore >= 1 ? best : null;
}

export default function Chatbot() {
  const { user, toast } = useApp();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      id: uid(), from: 'bot',
      text: `Hi ${user?.name?.split(' ')[0] || 'there'}! 👋 I’m Aria, your AI service assistant. I can help with billing, account access, orders, technical issues and more. What’s on your mind today?`,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      intent: 'greeting', confidence: 0.98, context: 'welcome',
      followUps: quickReplies,
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [contexts, setContexts] = useState([{ name: 'welcome', lifespan: 5 }]);
  const [showInspector, setShowInspector] = useState(true);
  const [fallbackCount, setFallbackCount] = useState(0);
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketForm, setTicketForm] = useState({ subject: '', priority: 'medium', desc: '' });
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  const pushContext = (name) => {
    if (!name || name === '—') return;
    setContexts((c) => {
      const filtered = c.filter((x) => x.name !== name);
      return [{ name, lifespan: 5 }, ...filtered].slice(0, 3);
    });
  };

  const send = (text) => {
    const value = (text ?? input).trim();
    if (!value) return;
    const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setMessages((m) => [...m, { id: uid(), from: 'user', text: value, time }]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const match = matchIntent(value);
      if (match) {
        pushContext(match.context);
        setMessages((m) => [...m, {
          id: uid(), from: 'bot', text: match.reply, time,
          intent: match.intent, confidence: match.confidence, context: match.context,
          entities: match.entities, followUps: match.followUps,
        }]);
      } else {
        setFallbackCount((c) => c + 1);
        pushContext('fallback');
        setMessages((m) => [...m, {
          id: uid(), from: 'bot', text: fallbackReply.reply, time,
          intent: 'fallback.default', confidence: 0.0, context: 'fallback',
          fallback: true, followUps: fallbackReply.followUps,
        }]);
      }
      setTyping(false);
    }, 900 + Math.random() * 600);
  };

  const handleFollowUp = (f) => {
    if (f === 'Talk to a human') { setShowTicketModal(true); return; }
    if (f === 'Browse services') { navigate('/app/services'); return; }
    if (f === 'Rate this chat') { navigate('/app/feedback'); return; }
    if (f === 'Start a new chat') { reset(); return; }
    send(f);
  };

  const reset = () => {
    setMessages([{
      id: uid(), from: 'bot',
      text: `Fresh start! 🌸 What can I help you with, ${user?.name?.split(' ')[0] || 'friend'}?`,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      intent: 'greeting', confidence: 0.98, context: 'welcome', followUps: quickReplies,
    }]);
    setContexts([{ name: 'welcome', lifespan: 5 }]);
    setFallbackCount(0);
  };

  const createTicket = () => {
    if (!ticketForm.subject) { toast('Please add a subject', 'error'); return; }
    setShowTicketModal(false);
    const tkt = `TKT-${4830 + Math.floor(Math.random() * 50)}`;
    setMessages((m) => [...m, {
      id: uid(), from: 'bot',
      text: `Done! 🎀 I’ve opened ticket ${tkt} and a human specialist will pick it up shortly. You can track its status anytime under My Tickets.`,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      intent: 'fallback.escalate', confidence: 0.0, context: 'escalation', ticket: tkt,
      followUps: ['Track my ticket', 'Start a new chat'],
    }]);
    toast(`Ticket ${tkt} created`);
    setTicketForm({ subject: '', priority: 'medium', desc: '' });
  };

  const lastBot = [...messages].reverse().find((m) => m.from === 'bot');

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-5 h-[calc(100vh-8.5rem)]">
      {/* Chat panel */}
      <div className="card flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-plum-100 bg-gradient-to-r from-white to-blush-50/40">
          <div className="relative">
            <div className="grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shadow-glow"><Bot size={22} /></div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <p className="font-bold text-plum-900">Aria</p>
              <Badge tone="blush"><Sparkles size={10} /> Dialogflow</Badge>
            </div>
            <p className="text-[11px] text-emerald-500 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online · typically replies instantly
            </p>
          </div>
          <button onClick={() => setShowInspector(!showInspector)} className="hidden lg:grid place-items-center w-9 h-9 rounded-xl hover:bg-blush-50 text-plum-400" title="Toggle inspector"><Layers size={17} /></button>
          <button onClick={reset} className="grid place-items-center w-9 h-9 rounded-xl hover:bg-blush-50 text-plum-400" title="New chat"><RotateCcw size={17} /></button>
        </div>

        {/* Context chips bar */}
        <div className="flex items-center gap-2 px-5 py-2 border-b border-plum-50 bg-plum-50/30 overflow-x-auto no-scrollbar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-plum-400 shrink-0 flex items-center gap-1"><Brain size={11} /> Contexts</span>
          <AnimatePresence mode="popLayout">
            {contexts.map((c) => (
              <motion.span key={c.name} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                className="chip bg-white border border-plum-200 text-plum-600 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-blush-400" /> {c.name} <span className="text-plum-300">·{c.lifespan}</span>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-5 py-5 space-y-4 chat-scroll">
          {messages.map((m) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2.5 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
              {m.from === 'bot' ? (
                <div className="grid place-items-center w-8 h-8 rounded-xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shrink-0 mt-1"><Bot size={15} /></div>
              ) : (
                <div className="grid place-items-center w-8 h-8 rounded-xl bg-plum-100 text-plum-600 font-bold text-xs shrink-0 mt-1">
                  {user?.name?.split(' ').map((n) => n[0]).slice(0, 2).join('') || 'U'}
                </div>
              )}
              <div className={`max-w-[82%] ${m.from === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.from === 'user'
                    ? 'bg-gradient-to-br from-blush-500 to-plum-500 text-white rounded-tr-md'
                    : m.fallback
                      ? 'bg-amber-50 text-amber-900 border border-amber-200 rounded-tl-md'
                      : 'bg-plum-50 text-plum-800 rounded-tl-md'
                }`}>
                  {m.text}
                </div>

                {/* Intent meta */}
                {m.from === 'bot' && m.intent && (
                  <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                    <span className="chip bg-plum-50 text-plum-500 text-[10px]"><Tag size={9} /> {m.intent}</span>
                    {m.confidence > 0 && (
                      <span className={`chip text-[10px] ${m.confidence >= 0.9 ? 'bg-emerald-50 text-emerald-600' : m.confidence >= 0.8 ? 'bg-amber-50 text-amber-600' : 'bg-rose-50 text-rose-600'}`}>
                        <Zap size={9} /> {(m.confidence * 100).toFixed(0)}%
                      </span>
                    )}
                    {m.fallback && <span className="chip bg-amber-100 text-amber-700 text-[10px]"><ShieldAlert size={9} /> Fallback</span>}
                    {m.ticket && <span className="chip bg-blush-100 text-blush-700 text-[10px]"><Ticket size={9} /> {m.ticket}</span>}
                  </div>
                )}

                {/* Entities */}
                {m.entities && Object.keys(m.entities).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {Object.entries(m.entities).map(([k, v]) => (
                      <span key={k} className="chip bg-white border border-plum-200 text-plum-500 text-[10px]">
                        <span className="font-bold text-plum-700">{k}</span>: {v}
                      </span>
                    ))}
                  </div>
                )}

                {/* Follow-ups */}
                {m.from === 'bot' && m.followUps && m.id === lastBot?.id && !typing && (
                  <div className="flex flex-wrap gap-2 mt-2.5">
                    {m.followUps.map((f) => (
                      <button key={f} onClick={() => handleFollowUp(f)}
                        className="chip bg-white border border-blush-200 text-blush-600 hover:bg-blush-50 hover:border-blush-300 transition">
                        {f} <ChevronRight size={11} />
                      </button>
                    ))}
                  </div>
                )}
                <span className="text-[10px] text-plum-300 mt-1 px-1">{m.time}</span>
              </div>
            </motion.div>
          ))}

          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5">
              <div className="grid place-items-center w-8 h-8 rounded-xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shrink-0"><Bot size={15} /></div>
              <div className="rounded-2xl rounded-tl-md bg-plum-50 px-4 py-3 flex items-center gap-1.5">
                <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-plum-100 p-3 sm:p-4">
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
                rows={1}
                placeholder="Ask Aria anything… (e.g. “I was charged twice”)"
                className="input resize-none pr-3 py-3 max-h-32"
                style={{ minHeight: 46 }}
              />
            </div>
            <button onClick={() => send()} disabled={!input.trim()}
              className="btn-primary h-[46px] w-[46px] p-0 shrink-0"><Send size={18} /></button>
          </div>
          <div className="flex items-center justify-between mt-2 px-1">
            <p className="text-[10px] text-plum-300">Aria can make mistakes. Escalate to a human anytime.</p>
            <button onClick={() => setShowTicketModal(true)} className="text-[10px] font-semibold text-blush-500 hover:text-blush-600 flex items-center gap-1"><Ticket size={10} /> Create ticket</button>
          </div>
        </div>
      </div>

      {/* Inspector panel */}
      {showInspector && (
        <div className="hidden lg:flex flex-col gap-4 overflow-y-auto no-scrollbar">
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="grid place-items-center w-8 h-8 rounded-xl bg-plum-50 text-plum-500"><Brain size={16} /></div>
              <div><p className="text-sm font-bold text-plum-900">Agent Inspector</p><p className="text-[10px] text-plum-400">Live Dialogflow state</p></div>
            </div>
            <div className="space-y-2.5">
              <div className="rounded-xl bg-plum-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-plum-400 mb-1">Detected intent</p>
                <p className="text-sm font-bold text-plum-800">{lastBot?.intent || '—'}</p>
              </div>
              <div className="rounded-xl bg-plum-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-plum-400 mb-1">Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-plum-100 overflow-hidden">
                    <motion.div animate={{ width: `${(lastBot?.confidence || 0) * 100}%` }} className="h-full rounded-full bg-gradient-to-r from-blush-500 to-plum-500" />
                  </div>
                  <span className="text-xs font-bold text-plum-700">{((lastBot?.confidence || 0) * 100).toFixed(0)}%</span>
                </div>
              </div>
              <div className="rounded-xl bg-plum-50 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-plum-400 mb-1.5">Active contexts</p>
                <div className="flex flex-wrap gap-1.5">
                  {contexts.map((c) => <span key={c.name} className="chip bg-white text-plum-600 text-[10px] border border-plum-200">{c.name}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="card p-4">
            <p className="text-sm font-bold text-plum-900 mb-1">Session stats</p>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="rounded-xl bg-blush-50 p-3 text-center">
                <p className="text-xl font-extrabold text-blush-600">{messages.filter((m) => m.from === 'user').length}</p>
                <p className="text-[10px] text-plum-400 font-medium">Your messages</p>
              </div>
              <div className="rounded-xl bg-plum-50 p-3 text-center">
                <p className="text-xl font-extrabold text-plum-600">{fallbackCount}</p>
                <p className="text-[10px] text-plum-400 font-medium">Fallbacks</p>
              </div>
            </div>
            {fallbackCount > 0 && (
              <div className="mt-3 rounded-xl bg-amber-50 border border-amber-200 p-3">
                <p className="text-[11px] text-amber-700 flex items-start gap-1.5"><Info size={12} className="mt-0.5 shrink-0" /> Aria wasn’t sure {fallbackCount} time{fallbackCount > 1 ? 's' : ''}. Consider escalating for a faster answer.</p>
                <button onClick={() => setShowTicketModal(true)} className="btn-soft w-full mt-2 text-xs py-2"><Ticket size={13} /> Escalate to human</button>
              </div>
            )}
          </div>

          <div className="card p-4">
            <p className="text-sm font-bold text-plum-900 mb-2">Try asking</p>
            <div className="space-y-1.5">
              {['I was charged twice', 'Reset my password', 'Where is my order?', 'How much is Premium?', 'My API key returns 401'].map((q) => (
                <button key={q} onClick={() => send(q)} className="w-full text-left text-xs text-plum-600 hover:text-blush-600 hover:bg-blush-50 rounded-lg px-2.5 py-1.5 transition flex items-center gap-1.5">
                  <MessageCircleHeart size={11} className="text-blush-400 shrink-0" /> {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Ticket modal */}
      <AnimatePresence>
        {showTicketModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center p-4 bg-plum-900/40 backdrop-blur-sm" onClick={() => setShowTicketModal(false)}>
            <motion.div initial={{ scale: 0.94, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()} className="card p-6 w-full max-w-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="grid place-items-center w-10 h-10 rounded-2xl bg-blush-50 text-blush-500"><Ticket size={20} /></div>
                  <div><h3 className="font-bold text-plum-900">Escalate to a human</h3><p className="text-xs text-plum-400">We’ll open a tracked ticket for you.</p></div>
                </div>
                <button onClick={() => setShowTicketModal(false)} className="p-2 rounded-xl hover:bg-plum-50"><X size={18} /></button>
              </div>
              <div className="space-y-3">
                <div><label className="label">Subject</label><input value={ticketForm.subject} onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })} className="input" placeholder="Briefly describe your issue" /></div>
                <div><label className="label">Priority</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['low', 'medium', 'high'].map((p) => (
                      <button key={p} onClick={() => setTicketForm({ ...ticketForm, priority: p })}
                        className={`py-2 rounded-xl text-xs font-semibold capitalize transition ${ticketForm.priority === p ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500'}`}>{p}</button>
                    ))}
                  </div>
                </div>
                <div><label className="label">Details <span className="text-plum-300 normal-case">(optional)</span></label><textarea value={ticketForm.desc} onChange={(e) => setTicketForm({ ...ticketForm, desc: e.target.value })} rows={3} className="input resize-none" placeholder="Add any context that helps…" /></div>
              </div>
              <div className="flex gap-2 mt-5">
                <button onClick={() => setShowTicketModal(false)} className="btn-ghost flex-1">Cancel</button>
                <button onClick={createTicket} className="btn-primary flex-1"><CheckCircle2 size={15} /> Create ticket</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
