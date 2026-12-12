import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star, MessageSquare, AlertTriangle, Lightbulb, TrendingUp, ThumbsUp, ThumbsDown,
  Search, Filter, CheckCircle2, Clock, ChevronRight,
} from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { PageHeader, StatCard, SectionCard, Badge, StatusBadge } from '../../components/ui';
import { feedback } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const ratingDist = [
  { stars: '5★', count: 412, color: '#10b981' },
  { stars: '4★', count: 268, color: '#9363c2' },
  { stars: '3★', count: 96, color: '#f59e0b' },
  { stars: '2★', count: 38, color: '#f7548c' },
  { stars: '1★', count: 22, color: '#ef4444' },
];

const typeDist = [
  { name: 'Ratings', value: 836, color: '#f7548c' },
  { name: 'Incorrect', value: 64, color: '#f59e0b' },
  { name: 'Suggestions', value: 112, color: '#9363c2' },
];

export default function FeedbackAnalysis() {
  const { toast } = useApp();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = feedback.filter((f) => {
    const mf = filter === 'all' || f.type === filter;
    const mq = !query || f.subject.toLowerCase().includes(query.toLowerCase()) || f.comment.toLowerCase().includes(query.toLowerCase());
    return mf && mq;
  });

  return (
    <div>
      <PageHeader eyebrow="Quality Assurance" icon={Star} title="Feedback Analysis" subtitle="Understand what users love — and what needs fixing."
        actions={<button onClick={() => toast('Feedback report exported')} className="btn-primary">Export report</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total feedback" value="1,012" delta={14} icon={MessageSquare} color="blush" />
        <StatCard label="Avg. rating" value="4.6" delta={2.2} icon={Star} color="amber" />
        <StatCard label="Issues reported" value="64" delta={-9} icon={AlertTriangle} color="rose" />
        <StatCard label="Suggestions" value="112" delta={6} icon={Lightbulb} color="plum" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <SectionCard className="lg:col-span-2" title="Rating distribution" subtitle="Across all rated conversations">
          <div className="h-56 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratingDist} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f0eaf7" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} />
                <YAxis type="category" dataKey="stars" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7d4aab' }} width={36} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} isAnimationActive={false}>
                  {ratingDist.map((d) => <Cell key={d.stars} fill={d.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Feedback types" subtitle="Breakdown">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={typeDist} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={38} outerRadius={62} paddingAngle={3}>
                  {typeDist.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-1">
            {typeDist.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                <span className="text-plum-500 flex-1">{d.name}</span><span className="font-bold text-plum-800">{d.value}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <SectionCard title="Top praise" subtitle="What users love">
          <div className="space-y-2">
            {['Fast, friendly responses', 'Quick replies save time', 'Accurate order tracking', 'Easy password reset'].map((p, i) => (
              <div key={p} className="flex items-center gap-2 rounded-xl bg-emerald-50 p-2.5">
                <ThumbsUp size={14} className="text-emerald-500 shrink-0" />
                <span className="text-xs text-emerald-800 flex-1">{p}</span>
                <span className="text-[10px] font-bold text-emerald-600">{120 - i * 22}</span>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Top complaints" subtitle="Needs attention">
          <div className="space-y-2">
            {['Refund timelines unclear', 'Outdated docs links', 'Enterprise pricing gaps', 'Escalation ETA missing'].map((p, i) => (
              <div key={p} className="flex items-center gap-2 rounded-xl bg-rose-50 p-2.5">
                <ThumbsDown size={14} className="text-rose-500 shrink-0" />
                <span className="text-xs text-rose-800 flex-1">{p}</span>
                <span className="text-[10px] font-bold text-rose-600">{48 - i * 9}</span>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Sentiment" subtitle="Overall tone">
          <div className="space-y-3">
            {[{ l: 'Positive', v: 68, c: 'emerald' }, { l: 'Neutral', v: 24, c: 'amber' }, { l: 'Negative', v: 8, c: 'rose' }].map((s) => (
              <div key={s.l}>
                <div className="flex items-center justify-between text-xs mb-1"><span className="text-plum-500">{s.l}</span><span className="font-bold text-plum-800">{s.v}%</span></div>
                <div className="h-2 rounded-full bg-plum-100 overflow-hidden"><div className={`h-full rounded-full bg-${s.c}-500`} style={{ width: `${s.v}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-plum-50 p-3">
            <p className="text-[11px] text-plum-500">Sentiment improved <span className="font-bold text-emerald-600">+6%</span> after the last agent retrain.</p>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="All feedback" subtitle="Review and respond to user input">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search feedback…" className="input pl-9 py-2 text-sm" />
          </div>
          <div className="flex gap-1.5">
            {['all', 'rating', 'incorrect', 'suggestion'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`chip px-3 py-2 capitalize ${filter === f ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500'}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          {filtered.map((f, i) => (
            <motion.div key={f.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
              className="flex items-start gap-3 rounded-2xl border border-plum-100 p-3.5">
              <div className={`grid place-items-center w-9 h-9 rounded-xl shrink-0 ${f.type === 'incorrect' ? 'bg-rose-50 text-rose-500' : f.type === 'suggestion' ? 'bg-plum-50 text-plum-500' : 'bg-amber-50 text-amber-500'}`}>
                {f.type === 'incorrect' ? <AlertTriangle size={15} /> : f.type === 'suggestion' ? <Lightbulb size={15} /> : <Star size={15} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="text-xs font-bold text-plum-800">{f.subject}</span>
                  <StatusBadge status={f.status} />
                  {f.rating > 0 && <span className="text-[10px] text-amber-500 font-bold">★ {f.rating}</span>}
                </div>
                <p className="text-[11px] text-plum-500 leading-relaxed">{f.comment}</p>
                <p className="text-[10px] text-plum-400 mt-1">{f.user} · {new Date(f.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
              </div>
              <button onClick={() => toast('Marked as reviewed')} className="btn-soft text-[11px] py-1.5 px-2.5 shrink-0">Review</button>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
