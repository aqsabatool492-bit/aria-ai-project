import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Plus, Search, Edit3, Eye, EyeOff, AlertTriangle, ThumbsUp, Save, X } from 'lucide-react';
import { PageHeader, SectionCard, Badge, StatusBadge, StatCard } from '../../components/ui';
import { faqs } from '../../data/mock';
import { useApp } from '../../context/AppContext';

export default function FAQs() {
  const { toast } = useApp();
  const [list, setList] = useState(faqs);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ q: '', category: 'Billing' });

  const filtered = list.filter((f) => {
    const mq = !query || f.q.toLowerCase().includes(query.toLowerCase());
    const mf = filter === 'all' || f.status === filter;
    return mq && mf;
  });

  const togglePublish = (id) => {
    setList(list.map((f) => f.id === id ? { ...f, status: f.status === 'published' ? 'draft' : 'published' } : f));
    toast('FAQ status updated');
  };

  const add = () => {
    if (!form.q) { toast('Question required', 'error'); return; }
    setList([{ id: `FAQ-${list.length + 11}`, q: form.q, category: form.category, status: 'draft', views: 0, helpful: 0, updated: '2026-12-11', author: 'Riya Kapoor' }, ...list]);
    setModal(false); setForm({ q: '', category: 'Billing' });
    toast('FAQ created as draft');
  };

  return (
    <div>
      <PageHeader eyebrow="Knowledge Management" icon={HelpCircle} title="FAQ Library" subtitle="Curate the answers Aria and your team rely on."
        actions={<button onClick={() => setModal(true)} className="btn-primary"><Plus size={16} /> New FAQ</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total FAQs" value={list.length} icon={HelpCircle} color="plum" />
        <StatCard label="Published" value={list.filter((f) => f.status === 'published').length} icon={Eye} color="emerald" />
        <StatCard label="Drafts" value={list.filter((f) => f.status === 'draft').length} icon={Edit3} color="amber" />
        <StatCard label="Outdated" value={list.filter((f) => f.status === 'outdated').length} icon={AlertTriangle} color="rose" />
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search FAQs…" className="input pl-10 py-2.5" />
          </div>
          <div className="flex gap-1.5">
            {['all', 'published', 'draft', 'outdated'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`chip px-3 py-2 capitalize ${filter === f ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500'}`}>{f}</button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {filtered.map((f, i) => (
            <motion.div key={f.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="flex items-center gap-3 rounded-2xl border border-plum-100 p-3.5 hover:border-blush-200 transition group">
              <div className="grid place-items-center w-9 h-9 rounded-xl bg-plum-50 text-plum-500 shrink-0"><HelpCircle size={16} /></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-plum-800 truncate">{f.q}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge tone="plum">{f.category}</Badge>
                  <span className="text-[10px] text-plum-400">{f.views} views · {f.helpful}% helpful</span>
                </div>
              </div>
              <StatusBadge status={f.status} />
              <div className="flex gap-1">
                <button onClick={() => togglePublish(f.id)} className="p-1.5 rounded-lg hover:bg-plum-50 text-plum-400" title="Toggle publish">
                  {f.status === 'published' ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button onClick={() => toast('Opening editor')} className="p-1.5 rounded-lg hover:bg-plum-50 text-plum-400"><Edit3 size={14} /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-plum-900/40 backdrop-blur-sm" onClick={() => setModal(false)}>
          <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} className="card p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4"><h3 className="font-bold text-plum-900">New FAQ</h3><button onClick={() => setModal(false)} className="p-2 rounded-xl hover:bg-plum-50"><X size={18} /></button></div>
            <div className="space-y-3">
              <div><label className="label">Question</label><input value={form.q} onChange={(e) => setForm({ ...form, q: e.target.value })} className="input" placeholder="What do you want to answer?" /></div>
              <div><label className="label">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input"><option>Billing</option><option>Account</option><option>Orders</option><option>Technical</option><option>Product</option><option>Privacy</option></select></div>
            </div>
            <div className="flex gap-2 mt-5"><button onClick={() => setModal(false)} className="btn-ghost flex-1">Cancel</button><button onClick={add} className="btn-primary flex-1"><Save size={15} /> Create</button></div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
