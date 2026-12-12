import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageSquare, Search, Bot, User, ShieldAlert, Zap, Tag, Eye, Clock,
  ChevronRight, Filter, Activity,
} from 'lucide-react';
import { PageHeader, StatCard, Badge, SectionCard } from '../../components/ui';
import { conversations } from '../../data/mock';

export default function ConversationMonitor() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(conversations[0]);

  const filtered = conversations.filter((c) => {
    const mq = !query || c.title.toLowerCase().includes(query.toLowerCase()) || c.user.toLowerCase().includes(query.toLowerCase());
    const mf = filter === 'all' || (filter === 'fallback' && c.fallback) || (filter === 'unresolved' && !c.resolved) || (filter === 'resolved' && c.resolved);
    return mq && mf;
  });

  return (
    <div>
      <PageHeader eyebrow="Support Operations" icon={Activity} title="Conversation Monitor" subtitle="Watch live and recent conversations to spot issues early."
        actions={<Link to="/admin/tickets" className="btn-ghost"><MessageSquare size={15} /> Ticket queue</Link>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Live now" value="7" icon={Activity} color="emerald" sub="Active sessions" />
        <StatCard label="Today" value="512" icon={MessageSquare} color="blush" />
        <StatCard label="Fallback chats" value={conversations.filter((c) => c.fallback).length} icon={ShieldAlert} color="amber" />
        <StatCard label="Unresolved" value={conversations.filter((c) => !c.resolved).length} icon={Clock} color="rose" />
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2">
          <div className="card p-3">
            <div className="relative mb-2">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-plum-300" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conversations…" className="input pl-9 py-2 text-sm" />
            </div>
            <div className="flex gap-1.5 mb-2 overflow-x-auto no-scrollbar">
              {[{ k: 'all', l: 'All' }, { k: 'fallback', l: 'Fallback' }, { k: 'unresolved', l: 'Open' }, { k: 'resolved', l: 'Resolved' }].map((f) => (
                <button key={f.k} onClick={() => setFilter(f.k)} className={`chip shrink-0 px-2.5 py-1.5 text-[11px] ${filter === f.k ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500'}`}>{f.l}</button>
              ))}
            </div>
            <div className="space-y-1 max-h-[58vh] overflow-y-auto no-scrollbar">
              {filtered.map((c) => (
                <button key={c.id} onClick={() => setSelected(c)}
                  className={`w-full text-left rounded-xl p-2.5 transition ${selected.id === c.id ? 'bg-blush-50 ring-1 ring-blush-200' : 'hover:bg-plum-50'}`}>
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs font-bold text-plum-800 truncate">{c.title}</span>
                    {c.fallback && <ShieldAlert size={12} className="text-amber-500 shrink-0" />}
                  </div>
                  <p className="text-[10px] text-plum-400">{c.user} · {c.messages} msgs · {c.duration}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {c.resolved ? <Badge tone="emerald">Resolved</Badge> : <Badge tone="amber">Open</Badge>}
                    {c.rating > 0 && <span className="text-[10px] text-amber-500 font-bold">★ {c.rating}</span>}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
            <div className="p-4 border-b border-plum-100 bg-gradient-to-r from-white to-blush-50/40 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-plum-400">{selected.id}</span>
                  {selected.fallback && <Badge tone="amber"><ShieldAlert size={9} /> Fallback</Badge>}
                </div>
                <h3 className="font-bold text-plum-900">{selected.title}</h3>
                <p className="text-[11px] text-plum-400">{selected.user} · {new Date(selected.date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-extrabold text-plum-800">{selected.messages}</p>
                <p className="text-[10px] text-plum-400">messages</p>
              </div>
            </div>
            <div className="p-4 space-y-3 max-h-[52vh] overflow-y-auto chat-scroll">
              {selected.transcript.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}>
                  {m.from === 'bot' ? <div className="grid place-items-center w-7 h-7 rounded-lg bg-gradient-to-br from-blush-500 to-plum-500 text-white shrink-0"><Bot size={13} /></div>
                    : <div className="grid place-items-center w-7 h-7 rounded-lg bg-plum-100 text-plum-600 text-[10px] font-bold shrink-0">{selected.user.split(' ').map((n) => n[0]).join('')}</div>}
                  <div className={`max-w-[80%] ${m.from === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div className={`rounded-2xl px-3 py-2 text-xs leading-relaxed ${m.from === 'user' ? 'bg-gradient-to-br from-blush-500 to-plum-500 text-white rounded-tr-md' : m.fallback ? 'bg-amber-50 text-amber-900 border border-amber-200 rounded-tl-md' : 'bg-plum-50 text-plum-800 rounded-tl-md'}`}>{m.text}</div>
                    {m.intent && (
                      <div className="flex items-center gap-1 mt-1">
                        <span className="chip bg-plum-50 text-plum-500 text-[9px]"><Tag size={8} /> {m.intent}</span>
                        {m.confidence > 0 && <span className="chip bg-emerald-50 text-emerald-600 text-[9px]"><Zap size={8} /> {(m.confidence * 100).toFixed(0)}%</span>}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-plum-100 flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {selected.intents.map((it) => <span key={it} className="chip bg-plum-50 text-plum-500 text-[10px]">{it}</span>)}
              </div>
              <Link to={`/admin/tickets`} className="btn-soft text-xs py-1.5 px-3">Escalate <ChevronRight size={12} /></Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
