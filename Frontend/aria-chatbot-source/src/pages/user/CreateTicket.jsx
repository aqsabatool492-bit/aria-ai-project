import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ticket, ArrowLeft, CheckCircle2, Sparkles, AlertCircle, Paperclip, Send } from 'lucide-react';
import { PageHeader, SectionCard, Badge } from '../../components/ui';
import { useApp } from '../../context/AppContext';
import { categories } from '../../data/mock';

export default function CreateTicket() {
  const navigate = useNavigate();
  const { toast } = useApp();
  const [form, setForm] = useState({ subject: '', category: 'billing', priority: 'medium', desc: '', email: 'aanya.sharma@example.com' });
  const [created, setCreated] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    if (!form.subject || !form.desc) { toast('Please fill in subject and description', 'error'); return; }
    const id = `TKT-${4830 + Math.floor(Math.random() * 60)}`;
    setCreated(id);
    toast(`Ticket ${id} created successfully`);
  };

  if (created) {
    return (
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-8 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}
            className="grid place-items-center w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 mx-auto mb-5">
            <CheckCircle2 size={40} />
          </motion.div>
          <h2 className="text-2xl font-extrabold text-plum-900">Ticket created! 🎀</h2>
          <p className="text-sm text-plum-400 mt-2">Your ticket has been logged and a specialist will respond shortly.</p>
          <div className="rounded-2xl bg-plum-50 p-4 my-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-plum-400">Tracking ID</p>
            <p className="text-2xl font-extrabold gradient-text mt-1">{created}</p>
          </div>
          <div className="flex gap-2">
            <Link to="/app/tickets" className="btn-ghost flex-1">View all tickets</Link>
            <Link to={`/app/tickets/${created}`} className="btn-primary flex-1">Track ticket</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <button onClick={() => navigate('/app/tickets')} className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-5">
        <ArrowLeft size={16} /> Back to tickets
      </button>
      <PageHeader eyebrow="Support" icon={Ticket} title="Create a ticket" subtitle="Can’t resolve it with Aria? A human specialist is one form away." />

      <form onSubmit={submit} className="space-y-5">
        <SectionCard title="What’s the issue?">
          <div className="space-y-4">
            <div>
              <label className="label">Subject</label>
              <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input" placeholder="e.g. Refund not received after 9 days" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Contact email</label>
                <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" />
              </div>
            </div>
            <div>
              <label className="label">Priority</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { k: 'low', l: 'Low', d: 'General question' },
                  { k: 'medium', l: 'Medium', d: 'Affects my work' },
                  { k: 'high', l: 'High', d: 'Blocking issue' },
                ].map((p) => (
                  <button type="button" key={p.k} onClick={() => setForm({ ...form, priority: p.k })}
                    className={`rounded-2xl border p-3 text-left transition ${form.priority === p.k ? 'border-blush-400 bg-blush-50 ring-2 ring-blush-100' : 'border-plum-200 hover:border-blush-200'}`}>
                    <p className="text-sm font-bold text-plum-800">{p.l}</p>
                    <p className="text-[11px] text-plum-400">{p.d}</p>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">Description</label>
              <textarea value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} rows={5} className="input resize-none" placeholder="Describe what happened, what you expected, and any steps you’ve tried…" />
            </div>
            <div className="flex items-center gap-2 rounded-2xl border border-dashed border-plum-200 p-4 text-plum-400 hover:border-blush-300 hover:bg-blush-50/30 transition cursor-pointer">
              <Paperclip size={18} />
              <span className="text-sm">Attach screenshots or files (optional)</span>
            </div>
          </div>
        </SectionCard>

        <div className="flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-200 p-4">
          <AlertCircle size={18} className="text-amber-500 shrink-0" />
          <p className="text-xs text-amber-700">High-priority tickets are answered within 4 hours. For urgent outages, use live chat with Aria first.</p>
        </div>

        <div className="flex justify-end gap-2">
          <Link to="/app/tickets" className="btn-ghost">Cancel</Link>
          <button type="submit" className="btn-primary"><Send size={15} /> Submit ticket</button>
        </div>
      </form>
    </div>
  );
}
