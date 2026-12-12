import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  History, Search, Bookmark, MessageSquare, Clock, ChevronRight, Star,
  Filter, BookmarkCheck, Sparkles, TrendingUp,
} from 'lucide-react';
import { PageHeader, StatCard, Badge, EmptyState } from '../../components/ui';
import { conversations } from '../../data/mock';
import { useApp } from '../../context/AppContext';

export default function ChatHistory() {
  const { savedConversations, toggleSave } = useApp();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all');
  const myConvs = conversations.filter((c) => c.userId === 'USR-1042');

  const filtered = myConvs.filter((c) => {
    const matchQ = !query || c.title.toLowerCase().includes(query.toLowerCase()) || c.intents.some((i) => i.includes(query.toLowerCase()));
    const matchTab = tab === 'all' || (tab === 'saved' && (savedConversations.includes(c.id) || c.saved)) || (tab === 'unresolved' && !c.resolved);
    return matchQ && matchTab;
  });

  return (
    <div>
      <PageHeader eyebrow="Conversation Intelligence" icon={History} title="Chat History" subtitle="Every conversation, searchable and saved — your personal knowledge base." />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total conversations" value={myConvs.length + 43} icon={MessageSquare} color="blush" />
        <StatCard label="Saved" value={savedConversations.length || 3} icon={Bookmark} color="plum" />
        <StatCard label="Avg. rating" value="4.2" icon={Star} color="amber" />
        <StatCard label="Resolved" value="86%" icon={TrendingUp} color="emerald" />
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conversations, intents…" className="input pl-10 py-2.5" />
          </div>
          <div className="flex items-center gap-1.5">
            {[{ k: 'all', l: 'All' }, { k: 'saved', l: 'Saved' }, { k: 'unresolved', l: 'Unresolved' }].map((t) => (
              <button key={t.k} onClick={() => setTab(t.k)}
                className={`chip px-3.5 py-2 ${tab === t.k ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500 hover:bg-plum-100'}`}>
                {t.l}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={History} title="No conversations found" desc="Try a different search or start a new chat with Aria."
            action={<Link to="/app/chat" className="btn-primary">Start a chat</Link>} />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((c, i) => {
              const isSaved = savedConversations.includes(c.id) || c.saved;
              return (
                <motion.div key={c.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-3 rounded-2xl border border-plum-100 p-4 hover:border-blush-200 hover:shadow-soft transition group">
                  <Link to={`/app/history/${c.id}`} className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-blush-100 to-plum-100 text-blush-500 shrink-0"><MessageSquare size={18} /></div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-plum-800 truncate group-hover:text-blush-600 transition">{c.title}</p>
                        {c.fallback && <Badge tone="amber">Fallback</Badge>}
                      </div>
                      <p className="text-[11px] text-plum-400 mt-0.5">
                        {new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {c.messages} messages · {c.duration}
                      </p>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {c.intents.map((it) => <span key={it} className="chip bg-plum-50 text-plum-500 text-[10px]">{it}</span>)}
                      </div>
                    </div>
                  </Link>
                  <div className="flex items-center gap-2 shrink-0">
                    {c.rating > 0 && <span className="hidden sm:flex items-center gap-0.5 text-xs font-bold text-amber-500"><Star size={12} fill="currentColor" /> {c.rating}</span>}
                    <button onClick={() => toggleSave(c.id)} className={`p-2 rounded-xl transition ${isSaved ? 'text-blush-500 bg-blush-50' : 'text-plum-300 hover:bg-plum-50'}`} title="Save">
                      {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                    </button>
                    <Link to={`/app/history/${c.id}`} className="p-2 rounded-xl text-plum-300 hover:text-blush-500 hover:bg-blush-50 transition"><ChevronRight size={18} /></Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Personalized FAQs */}
      <div className="card p-5 sm:p-6 mt-6">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={18} className="text-blush-500" />
          <h3 className="font-bold text-plum-900">Your personalized FAQs</h3>
          <Badge tone="blush">AI-generated</Badge>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { q: 'How long do refunds take?', a: '5–7 business days to your original payment method.', from: 'CNV-9001' },
            { q: 'How do I reset my password?', a: 'Use “Forgot password” on the login screen — link valid 30 min.', from: 'CNV-9002' },
            { q: 'Where is my order?', a: 'Track live under Orders; ETA shown per shipment.', from: 'CNV-9003' },
            { q: 'Why does my API key fail?', a: 'Keys rotate — generate a new one under Developer → API Keys.', from: 'CNV-9005' },
          ].map((f) => (
            <div key={f.q} className="rounded-2xl bg-plum-50/60 p-4">
              <p className="text-sm font-semibold text-plum-800">{f.q}</p>
              <p className="text-xs text-plum-500 mt-1">{f.a}</p>
              <Link to={`/app/history/${f.from}`} className="text-[11px] font-semibold text-blush-500 mt-2 inline-flex items-center gap-1">From conversation <ChevronRight size={11} /></Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
