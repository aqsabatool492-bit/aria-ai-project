import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, Plus, Search, Edit3, Trash2, Eye, Sparkles, CreditCard, UserCog,
  Wrench, Package, ShieldCheck, X, Save,
} from 'lucide-react';
import { PageHeader, SectionCard, Badge, StatCard } from '../../components/ui';
import { categories, services } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const iconMap = { CreditCard, UserCog, Wrench, Package, ShieldCheck, Sparkles };
const catColor = { blush: 'from-blush-500 to-blush-400', plum: 'from-plum-500 to-plum-400', sky: 'from-sky-500 to-cyan-400', amber: 'from-amber-500 to-orange-400', emerald: 'from-emerald-500 to-teal-400', violet: 'from-violet-500 to-purple-400' };

export default function ServiceCategories() {
  const { toast } = useApp();
  const [cats, setCats] = useState(categories);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: '', desc: '', color: 'blush' });

  const add = () => {
    if (!form.name) { toast('Category name required', 'error'); return; }
    setCats([...cats, { id: form.name.toLowerCase().replace(/\s+/g, '-'), name: form.name, icon: 'Sparkles', color: form.color, count: 0, desc: form.desc }]);
    setModal(false); setForm({ name: '', desc: '', color: 'blush' });
    toast('Category created');
  };

  return (
    <div>
      <PageHeader eyebrow="Knowledge Management" icon={BookOpen} title="Service Categories" subtitle="Organise your service catalogue into clear, browsable groups."
        actions={<button onClick={() => setModal(true)} className="btn-primary"><Plus size={16} /> New category</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Categories" value={cats.length} icon={BookOpen} color="plum" />
        <StatCard label="Services" value={services.length} icon={Sparkles} color="blush" />
        <StatCard label="Published" value={services.filter((s) => s.status === 'active').length} icon={Eye} color="emerald" />
        <StatCard label="Avg. per category" value={(services.length / cats.length).toFixed(1)} icon={Package} color="amber" />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cats.map((c, i) => {
          const Icon = iconMap[c.icon] || Sparkles;
          const catServices = services.filter((s) => s.category === c.id);
          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card card-hover p-5 group">
              <div className="flex items-start justify-between mb-3">
                <div className={`grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br ${catColor[c.color] || catColor.blush} text-white shadow-md`}><Icon size={22} /></div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                  <button onClick={() => toast('Edit mode')} className="p-1.5 rounded-lg hover:bg-plum-50 text-plum-400"><Edit3 size={14} /></button>
                  <button onClick={() => toast('Category archived', 'info')} className="p-1.5 rounded-lg hover:bg-rose-50 text-plum-400 hover:text-rose-500"><Trash2 size={14} /></button>
                </div>
              </div>
              <h3 className="font-bold text-plum-900">{c.name}</h3>
              <p className="text-xs text-plum-400 mt-1 line-clamp-2 leading-relaxed">{c.desc}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-plum-50">
                <Badge tone={c.color}>{catServices.length} services</Badge>
                <span className="text-[11px] text-plum-400">{c.count} FAQs</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4 bg-plum-900/40 backdrop-blur-sm" onClick={() => setModal(false)}>
          <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} className="card p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-plum-900">New category</h3>
              <button onClick={() => setModal(false)} className="p-2 rounded-xl hover:bg-plum-50"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div><label className="label">Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="e.g. Shipping & Logistics" /></div>
              <div><label className="label">Description</label><textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} rows={3} className="input resize-none" /></div>
              <div><label className="label">Colour</label>
                <div className="flex gap-2">
                  {Object.keys(catColor).map((c) => (
                    <button key={c} onClick={() => setForm({ ...form, color: c })} className={`w-8 h-8 rounded-xl bg-gradient-to-br ${catColor[c]} ${form.color === c ? 'ring-2 ring-offset-2 ring-plum-400' : ''}`} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-5">
              <button onClick={() => setModal(false)} className="btn-ghost flex-1">Cancel</button>
              <button onClick={add} className="btn-primary flex-1"><Save size={15} /> Create</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
