import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileEdit, Save, Eye, Send, AlertTriangle, CheckCircle2, Clock, Sparkles,
  Bold, Italic, List, Link2, Heading, Undo2, Redo2, Globe,
} from 'lucide-react';
import { PageHeader, SectionCard, Badge, StatusBadge } from '../../components/ui';
import { services } from '../../data/mock';
import { useApp } from '../../context/AppContext';

export default function ContentEditor() {
  const { toast } = useApp();
  const [selected, setSelected] = useState(services[0].id);
  const svc = services.find((s) => s.id === selected) || services[0];
  const [title, setTitle] = useState(svc.name);
  const [body, setBody] = useState(`${svc.desc}\n\n## How it works\n${svc.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n## Good to know\n${svc.faqs.map((f) => `**${f.q}** — ${f.a}`).join('\n\n')}`);
  const [status, setStatus] = useState('published');
  const [outdated, setOutdated] = useState(false);

  const pick = (id) => {
    const s = services.find((x) => x.id === id);
    setSelected(id); setTitle(s.name);
    setBody(`${s.desc}\n\n## How it works\n${s.steps.map((x, i) => `${i + 1}. ${x}`).join('\n')}`);
  };

  return (
    <div>
      <PageHeader eyebrow="Knowledge Management" icon={FileEdit} title="Content Editor" subtitle="Write, review and publish the service content Aria serves."
        actions={<>
          <button onClick={() => toast('Draft saved')} className="btn-ghost"><Save size={15} /> Save draft</button>
          <button onClick={() => { setStatus('published'); toast('Content published 🎀'); }} className="btn-primary"><Send size={15} /> Publish</button>
        </>} />

      <div className="grid lg:grid-cols-4 gap-5">
        {/* Doc list */}
        <div className="lg:col-span-1">
          <div className="card p-2 max-h-[70vh] overflow-y-auto no-scrollbar">
            <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-plum-300">Service pages</p>
            {services.map((s) => (
              <button key={s.id} onClick={() => pick(s.id)}
                className={`w-full text-left rounded-xl px-3 py-2.5 transition ${selected === s.id ? 'bg-blush-50 text-blush-700' : 'text-plum-600 hover:bg-plum-50'}`}>
                <p className="text-xs font-semibold truncate">{s.name}</p>
                <p className="text-[10px] text-plum-400">{s.id}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="lg:col-span-3 space-y-4">
          <div className="card p-5">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <StatusBadge status={status} />
              <Badge tone="plum">{svc.category}</Badge>
              {outdated && <Badge tone="rose"><AlertTriangle size={10} /> Flagged outdated</Badge>}
              <div className="ml-auto flex items-center gap-2">
                <button onClick={() => setOutdated(!outdated)} className={`chip ${outdated ? 'bg-rose-100 text-rose-600' : 'bg-plum-50 text-plum-500'}`}><AlertTriangle size={11} /> {outdated ? 'Outdated' : 'Mark outdated'}</button>
                <button onClick={() => toast('Preview opened')} className="chip bg-plum-50 text-plum-500"><Eye size={11} /> Preview</button>
              </div>
            </div>

            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full text-2xl font-extrabold text-plum-900 bg-transparent focus:outline-none mb-3" />

            {/* Toolbar */}
            <div className="flex items-center gap-1 border-y border-plum-100 py-2 mb-3">
              {[Bold, Italic, Heading, List, Link2].map((I, i) => (
                <button key={i} className="p-2 rounded-lg hover:bg-plum-50 text-plum-500"><I size={15} /></button>
              ))}
              <div className="w-px h-5 bg-plum-100 mx-1" />
              <button className="p-2 rounded-lg hover:bg-plum-50 text-plum-500"><Undo2 size={15} /></button>
              <button className="p-2 rounded-lg hover:bg-plum-50 text-plum-500"><Redo2 size={15} /></button>
              <span className="ml-auto text-[10px] text-plum-400 flex items-center gap-1"><Clock size={10} /> Autosaved 2m ago</span>
            </div>

            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={16}
              className="w-full text-sm text-plum-700 leading-relaxed bg-transparent focus:outline-none resize-none font-mono" />
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            {[
              { l: 'Word count', v: body.split(/\s+/).filter(Boolean).length, icon: FileEdit, c: 'plum' },
              { l: 'Readability', v: 'Good', icon: CheckCircle2, c: 'emerald' },
              { l: 'Last updated', v: 'Today', icon: Clock, c: 'amber' },
            ].map((s) => (
              <div key={s.l} className="card p-4 flex items-center gap-3">
                <div className={`grid place-items-center w-9 h-9 rounded-xl bg-${s.c}-50 text-${s.c}-500`}><s.icon size={16} /></div>
                <div><p className="text-lg font-extrabold text-plum-900">{s.v}</p><p className="text-[11px] text-plum-400">{s.l}</p></div>
              </div>
            ))}
          </div>

          <div className="card p-4 flex items-center gap-3 bg-gradient-to-r from-blush-50 to-plum-50 border-blush-100">
            <Sparkles size={18} className="text-blush-500" />
            <p className="text-xs text-plum-600 flex-1">Aria suggests adding a “What if my refund is late?” section — 3 users asked this in the last week.</p>
            <button onClick={() => toast('Suggestion applied')} className="btn-soft text-xs py-1.5">Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
}
