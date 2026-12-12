import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Tag, Plus, Search, Save, X, Regex, List, Type, Layers, Trash2 } from 'lucide-react';
import { PageHeader, SectionCard, Badge, StatCard } from '../../components/ui';
import { entities } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const typeIcon = { enum: List, regex: Regex, system: Type };
const typeTone = { enum: 'blush', regex: 'plum', system: 'sky' };

export default function EntityManager() {
  const { toast } = useApp();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(entities[0]);
  const [values, setValues] = useState([
    { v: 'refund', syn: ['money back', 'reimburse', 'return payment'] },
    { v: 'password reset', syn: ['forgot password', 'locked out', 'reset login'] },
    { v: 'order tracking', syn: ['where is my order', 'track package', 'shipping status'] },
    { v: 'subscription', syn: ['my plan', 'billing cycle', 'membership'] },
  ]);
  const [newVal, setNewVal] = useState('');

  const filtered = entities.filter((e) => !query || e.display.toLowerCase().includes(query.toLowerCase()) || e.name.includes(query.toLowerCase()));

  const addVal = () => {
    if (!newVal.trim()) return;
    setValues([...values, { v: newVal.trim(), syn: [] }]);
    setNewVal('');
    toast('Entity value added');
  };

  return (
    <div>
      <PageHeader eyebrow="Dialogflow Agent" icon={Tag} title="Entity Manager" subtitle="Define the structured data Aria extracts from user messages."
        actions={<button onClick={() => toast('New entity created')} className="btn-primary"><Plus size={16} /> New entity</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total entities" value={entities.length} icon={Tag} color="plum" />
        <StatCard label="Enum types" value={entities.filter((e) => e.type === 'enum').length} icon={List} color="blush" />
        <StatCard label="System" value={entities.filter((e) => e.type === 'system').length} icon={Type} color="sky" />
        <StatCard label="Total values" value={entities.reduce((a, e) => a + e.values, 0)} icon={Layers} color="emerald" />
      </div>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2">
          <div className="card p-3">
            <div className="relative mb-3">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-plum-300" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search entities…" className="input pl-9 py-2 text-sm" />
            </div>
            <div className="space-y-1">
              {filtered.map((e) => {
                const Icon = typeIcon[e.type] || Tag;
                return (
                  <button key={e.id} onClick={() => setSelected(e)}
                    className={`w-full text-left rounded-xl p-2.5 transition ${selected.id === e.id ? 'bg-blush-50 ring-1 ring-blush-200' : 'hover:bg-plum-50'}`}>
                    <div className="flex items-center gap-2">
                      <div className={`grid place-items-center w-7 h-7 rounded-lg bg-${typeTone[e.type]}-50 text-${typeTone[e.type]}-500`}><Icon size={13} /></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-plum-800 truncate">{e.display}</p>
                        <p className="text-[10px] font-mono text-plum-400">{e.name}</p>
                      </div>
                      <Badge tone={typeTone[e.type]}>{e.type}</Badge>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-4">
          <motion.div key={selected.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h2 className="text-lg font-extrabold text-plum-900">{selected.display}</h2>
                <p className="text-xs font-mono text-plum-400">{selected.name}</p>
              </div>
              <Badge tone={typeTone[selected.type]}>{selected.type} entity</Badge>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { l: 'Values', v: selected.values },
                { l: 'Synonyms', v: selected.synonyms },
                { l: 'Used by', v: `${selected.usedBy} intents` },
              ].map((s) => (
                <div key={s.l} className="rounded-xl bg-plum-50 p-2.5 text-center">
                  <p className="text-lg font-extrabold text-plum-800">{s.v}</p>
                  <p className="text-[10px] text-plum-400">{s.l}</p>
                </div>
              ))}
            </div>
            {selected.pattern && (
              <div className="mt-3 rounded-xl bg-plum-900 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-plum-300 mb-1">Regex pattern</p>
                <code className="text-xs text-blush-300 font-mono">{selected.pattern}</code>
              </div>
            )}
          </motion.div>

          <SectionCard title="Entity values & synonyms" subtitle="Each value with its recognised variations">
            <div className="space-y-2 mb-3">
              {values.map((v, i) => (
                <div key={i} className="rounded-xl border border-plum-100 p-2.5 group">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-plum-800">{v.v}</span>
                    <button onClick={() => setValues(values.filter((_, j) => j !== i))} className="ml-auto opacity-0 group-hover:opacity-100 text-plum-300 hover:text-rose-500"><Trash2 size={12} /></button>
                  </div>
                  {v.syn.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {v.syn.map((s) => <span key={s} className="chip bg-plum-50 text-plum-500 text-[10px]">{s}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={newVal} onChange={(e) => setNewVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addVal()} placeholder="Add a value…" className="input py-2 text-sm flex-1" />
              <button onClick={addVal} className="btn-primary px-4"><Plus size={15} /></button>
            </div>
            <button onClick={() => toast('Entity saved')} className="btn-primary w-full mt-3 text-sm"><Save size={14} /> Save entity</button>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
