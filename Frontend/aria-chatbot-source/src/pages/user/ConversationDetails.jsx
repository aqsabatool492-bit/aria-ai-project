import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Bot, Star, Clock, MessageSquare, Bookmark, BookmarkCheck,
  Ticket, Tag, Zap, ShieldAlert, Download, Share2, Sparkles,
} from 'lucide-react';
import { conversations } from '../../data/mock';
import { Badge, SectionCard } from '../../components/ui';
import { useApp } from '../../context/AppContext';

export default function ConversationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedConversations, toggleSave, toast } = useApp();
  const conv = conversations.find((c) => c.id === id) || conversations[0];
  const isSaved = savedConversations.includes(conv.id) || conv.saved;

  return (
    <div>
      <button onClick={() => navigate('/app/history')} className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-5">
        <ArrowLeft size={16} /> Back to history
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
            {/* Header */}
            <div className="p-5 border-b border-plum-100 bg-gradient-to-r from-white to-blush-50/40">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-bold text-plum-400">{conv.id}</span>
                    {conv.resolved ? <Badge tone="emerald">Resolved</Badge> : <Badge tone="amber">Unresolved</Badge>}
                    {conv.fallback && <Badge tone="amber"><ShieldAlert size={10} /> Fallback</Badge>}
                  </div>
                  <h1 className="text-xl font-extrabold text-plum-900">{conv.title}</h1>
                  <p className="text-xs text-plum-400 mt-1">
                    {new Date(conv.date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })} · {conv.duration} · {conv.messages} messages
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button onClick={() => toggleSave(conv.id)} className={`p-2.5 rounded-xl transition ${isSaved ? 'text-blush-500 bg-blush-50' : 'text-plum-300 hover:bg-plum-50'}`}>
                    {isSaved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
                  </button>
                  <button onClick={() => toast('Transcript downloaded')} className="p-2.5 rounded-xl text-plum-300 hover:bg-plum-50"><Download size={17} /></button>
                  <button onClick={() => toast('Share link copied')} className="p-2.5 rounded-xl text-plum-300 hover:bg-plum-50"><Share2 size={17} /></button>
                </div>
              </div>
            </div>

            {/* Transcript */}
            <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto chat-scroll">
              {conv.transcript.map((m, i) => (
                <div key={i} className={`flex gap-2.5 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
                  {m.from === 'bot' ? (
                    <div className="grid place-items-center w-8 h-8 rounded-xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shrink-0 mt-1"><Bot size={15} /></div>
                  ) : (
                    <div className="grid place-items-center w-8 h-8 rounded-xl bg-plum-100 text-plum-600 font-bold text-xs shrink-0 mt-1">AS</div>
                  )}
                  <div className={`max-w-[80%] ${m.from === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'bg-gradient-to-br from-blush-500 to-plum-500 text-white rounded-tr-md' : m.fallback ? 'bg-amber-50 text-amber-900 border border-amber-200 rounded-tl-md' : 'bg-plum-50 text-plum-800 rounded-tl-md'}`}>
                      {m.text}
                    </div>
                    {m.intent && (
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span className="chip bg-plum-50 text-plum-500 text-[10px]"><Tag size={9} /> {m.intent}</span>
                        {m.confidence > 0 && <span className={`chip text-[10px] ${m.confidence >= 0.9 ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}><Zap size={9} /> {(m.confidence * 100).toFixed(0)}%</span>}
                        {m.fallback && <span className="chip bg-amber-100 text-amber-700 text-[10px]"><ShieldAlert size={9} /> Fallback</span>}
                      </div>
                    )}
                    {m.entities && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {Object.entries(m.entities).map(([k, v]) => (
                          <span key={k} className="chip bg-white border border-plum-200 text-plum-500 text-[10px]"><span className="font-bold text-plum-700">{k}</span>: {v}</span>
                        ))}
                      </div>
                    )}
                    <span className="text-[10px] text-plum-300 mt-1 px-1">{m.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <SectionCard title="Conversation summary">
            <div className="space-y-2.5 text-sm">
              {[
                { l: 'Duration', v: conv.duration },
                { l: 'Messages', v: conv.messages },
                { l: 'Sentiment', v: conv.sentiment },
                { l: 'Rating', v: conv.rating ? `${conv.rating} / 5` : 'Not rated' },
                { l: 'Ticket', v: conv.ticket || 'None' },
              ].map((r) => (
                <div key={r.l} className="flex items-center justify-between">
                  <span className="text-plum-400">{r.l}</span>
                  <span className="font-semibold text-plum-800 capitalize">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-plum-50">
              {conv.intents.map((it) => <span key={it} className="chip bg-plum-50 text-plum-500 text-[10px]">{it}</span>)}
            </div>
          </SectionCard>

          {conv.ticket && (
            <SectionCard title="Linked ticket">
              <Link to={`/app/tickets/${conv.ticket}`} className="flex items-center gap-3 rounded-2xl bg-blush-50 p-3 hover:bg-blush-100 transition">
                <div className="grid place-items-center w-9 h-9 rounded-xl bg-white text-blush-500"><Ticket size={16} /></div>
                <div className="flex-1"><p className="text-sm font-bold text-plum-800">{conv.ticket}</p><p className="text-[11px] text-plum-400">View ticket status</p></div>
              </Link>
            </SectionCard>
          )}

          <div className="card p-5 bg-gradient-to-br from-blush-50 to-plum-50 border-blush-100">
            <Sparkles size={20} className="text-blush-500 mb-2" />
            <p className="font-bold text-plum-900 text-sm">Rate this conversation</p>
            <p className="text-xs text-plum-500 mt-1 mb-3">Your feedback helps Aria improve.</p>
            <Link to="/app/feedback" className="btn-primary w-full text-sm"><Star size={15} /> Give feedback</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
