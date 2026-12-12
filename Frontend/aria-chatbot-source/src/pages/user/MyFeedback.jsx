import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MessageSquare, AlertTriangle, Lightbulb, Search, ChevronRight, CheckCircle2, Clock } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge, Badge, EmptyState } from '../../components/ui';
import { feedback } from '../../data/mock';

const typeIcon = { rating: Star, incorrect: AlertTriangle, suggestion: Lightbulb };
const typeTone = { rating: 'amber', incorrect: 'rose', suggestion: 'plum' };

export default function MyFeedback() {
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const mine = feedback.filter((f) => f.userId === 'USR-1042');
  const filtered = mine.filter((f) => {
    const matchT = tab === 'all' || f.type === tab;
    const matchQ = !query || f.subject.toLowerCase().includes(query.toLowerCase());
    return matchT && matchQ;
  });

  return (
    <div>
      <PageHeader eyebrow="Feedback Center" icon={Star} title="My Feedback" subtitle="Track everything you’ve submitted and how it was handled."
        actions={<Link to="/app/feedback" className="btn-primary"><MessageSquare size={16} /> New feedback</Link>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total submitted" value={mine.length} icon={MessageSquare} color="blush" />
        <StatCard label="Ratings" value={mine.filter((f) => f.type === 'rating').length} icon={Star} color="amber" />
        <StatCard label="Issues reported" value={mine.filter((f) => f.type === 'incorrect').length} icon={AlertTriangle} color="rose" />
        <StatCard label="Suggestions" value={mine.filter((f) => f.type === 'suggestion').length} icon={Lightbulb} color="plum" />
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your feedback…" className="input pl-10 py-2.5" />
          </div>
          <div className="flex items-center gap-1.5">
            {[{ k: 'all', l: 'All' }, { k: 'rating', l: 'Ratings' }, { k: 'incorrect', l: 'Issues' }, { k: 'suggestion', l: 'Ideas' }].map((t) => (
              <button key={t.k} onClick={() => setTab(t.k)}
                className={`chip px-3 py-2 ${tab === t.k ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500 hover:bg-plum-100'}`}>{t.l}</button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Star} title="No feedback yet" desc="Share your first rating or suggestion to help Aria improve."
            action={<Link to="/app/feedback" className="btn-primary">Give feedback</Link>} />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((f, i) => {
              const Icon = typeIcon[f.type];
              return (
                <motion.div key={f.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="rounded-2xl border border-plum-100 p-4 hover:border-blush-200 transition">
                  <div className="flex items-start gap-3">
                    <div className={`grid place-items-center w-10 h-10 rounded-xl bg-${typeTone[f.type]}-50 text-${typeTone[f.type]}-500 shrink-0`}><Icon size={18} /></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-bold text-plum-400">{f.id}</span>
                        <Badge tone={typeTone[f.type]}>{f.type}</Badge>
                        <StatusBadge status={f.status} />
                      </div>
                      <p className="text-sm font-semibold text-plum-800">{f.subject}</p>
                      <p className="text-xs text-plum-500 mt-1 leading-relaxed">{f.comment}</p>
                      <div className="flex items-center gap-3 mt-2">
                        {f.rating > 0 && (
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={12} className={n <= f.rating ? 'text-amber-400 fill-amber-400' : 'text-plum-200'} />)}
                          </div>
                        )}
                        <span className="text-[11px] text-plum-400 flex items-center gap-1"><Clock size={10} /> {new Date(f.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                        {f.conversation && <Link to={`/app/history/${f.conversation}`} className="text-[11px] font-semibold text-blush-500 flex items-center gap-0.5">View chat <ChevronRight size={10} /></Link>}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
