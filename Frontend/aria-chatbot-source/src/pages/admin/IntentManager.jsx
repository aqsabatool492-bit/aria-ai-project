import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot, Plus, Search, Tag, Zap, Layers, MessageSquare, ChevronRight, Save, X,
  CheckCircle2, AlertTriangle, Brain, Sparkles,
} from 'lucide-react';
import { PageHeader, SectionCard, Badge, StatusBadge, StatCard, ProgressBar } from '../../components/ui';
import { intents } from '../../data/mock';
import { useApp } from '../../context/AppContext';

export default function IntentManager() {
  const { toast } = useApp();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(intents[1]);
  const [phrases, setPhrases] = useState([
    'I want a refund', 'I was charged twice', 'Can I get my money back?',
    'duplicate charge on my card', 'please refund my payment', 'I need a reimbursement',
  ]);
  const [newPhrase, setNewPhrase] = useState('');

  const filtered = intents.filter((i) => !query || i.display.toLowerCase().includes(query.toLowerCase()) || i.name.includes(query.toLowerCase()));

  const addPhrase = () => {
    if (!newPhrase.trim()) return;
    setPhrases([...phrases, newPhrase.trim()]);
    setNewPhrase('');
    toast('Training phrase added');
  };

  return (
    <div>
      <PageHeader eyebrow="Dialogflow Agent" icon={Bot} title="Intent Manager" subtitle="Train intents, map responses and manage conversation contexts."
        actions={<button onClick={() => toast('New intent created')} className="btn-primary"><Plus size={16} /> New intent</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total intents" value={intents.length} icon={Bot} color="plum" />
        <StatCard label="Trained" value={intents.filter((i) => i.status === 'trained').length} icon={CheckCircle2} color="emerald" />
        <StatCard label="Needs review" value={intents.filter((i) => i.status === 'needs_review').length} icon={AlertTriangle} color="amber" />
        <StatCard label="Avg. confidence" value="91%" icon={Zap} color="blush" />
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        {/* List */}
        <div className="lg:col-span-2">
          <div className="card p-3">
            <div className="relative mb-3">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-plum-300" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search intents…" className="input pl-9 py-2 text-sm" />
            </div>
            <div className="space-y-1 max-h-[60vh] overflow-y-auto no-scrollbar">
              {filtered.map((it) => (
                <button key={it.id} onClick={() => setSelected(it)}
                  className={`w-full text-left rounded-xl p-2.5 transition ${selected.id === it.id ? 'bg-blush-50 ring-1 ring-blush-200' : 'hover:bg-plum-50'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-plum-800 truncate">{it.display}</span>
                    <StatusBadge status={it.status} />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-plum-400">
                    <span className="font-mono">{it.name}</span>
                    <span>· {it.phrases} phrases</span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="flex-1 h-1 rounded-full bg-plum-100 overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-blush-500 to-plum-500" style={{ width: `${it.confidence * 100}%` }} /></div>
                    <span className="text-[9px] font-bold text-plum-500">{(it.confidence * 100).toFixed(0)}%</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-3 space-y-4">
          <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-lg font-extrabold text-plum-900">{selected.display}</h2>
                  <StatusBadge status={selected.status} />
                </div>
                <p className="text-xs font-mono text-plum-400">{selected.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-extrabold gradient-text">{(selected.confidence * 100).toFixed(0)}%</p>
                <p className="text-[10px] text-plum-400">confidence</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { l: 'Hits', v: selected.hits.toLocaleString(), icon: MessageSquare },
                { l: 'Responses', v: selected.responses, icon: Sparkles },
                { l: 'Context', v: selected.context, icon: Layers },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-plum-50 p-2.5">
                  <s.icon size={13} className="text-plum-400 mb-1" />
                  <p className="text-sm font-bold text-plum-800 truncate">{s.v}</p>
                  <p className="text-[10px] text-plum-400">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <SectionCard title="Training phrases" subtitle={`${phrases.length} phrases teach Aria to recognise this intent`}>
            <div className="space-y-1.5 mb-3">
              {phrases.map((p, i) => (
                <div key={i} className="flex items-center gap-2 rounded-xl bg-plum-50/60 px-3 py-2 group">
                  <Tag size={12} className="text-blush-400 shrink-0" />
                  <span className="text-xs text-plum-700 flex-1">{p}</span>
                  <button onClick={() => setPhrases(phrases.filter((_, j) => j !== i))} className="opacity-0 group-hover:opacity-100 text-plum-300 hover:text-rose-500"><X size={13} /></button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={newPhrase} onChange={(e) => setNewPhrase(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addPhrase()} placeholder="Add a training phrase…" className="input py-2 text-sm flex-1" />
              <button onClick={addPhrase} className="btn-primary px-4"><Plus size={15} /></button>
            </div>
          </SectionCard>

          <SectionCard title="Response mapping" subtitle="What Aria replies with">
            <div className="rounded-2xl bg-gradient-to-br from-blush-50 to-plum-50 p-4">
              <div className="flex items-center gap-2 mb-2"><Bot size={14} className="text-blush-500" /><span className="text-[10px] font-bold uppercase tracking-wider text-plum-400">Default response</span></div>
              <p className="text-sm text-plum-700 leading-relaxed">I can help with that! 💸 I see a duplicate charge of $29.00 on Dec 3. I can file a refund request right now — it usually lands back on your card in 5–7 business days. Shall I go ahead?</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {['Yes, file the refund', 'How long will it take?', 'Talk to a human'].map((f) => <span key={f} className="chip bg-white text-plum-500 text-[10px] border border-plum-200">{f}</span>)}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 rounded-xl bg-emerald-50 p-2.5">
              <Layers size={14} className="text-emerald-500" />
              <p className="text-[11px] text-emerald-700">Sets context <span className="font-bold">{selected.context}</span> for 5 turns — enables follow-up questions.</p>
            </div>
            <button onClick={() => toast('Intent saved & queued for training')} className="btn-primary w-full mt-3 text-sm"><Save size={14} /> Save & train</button>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
