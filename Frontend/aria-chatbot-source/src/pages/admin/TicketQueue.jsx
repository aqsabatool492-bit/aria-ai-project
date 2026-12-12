import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Headphones, Search, Filter, Clock, ChevronRight, AlertCircle, User,
  ArrowUpRight, CheckCircle2, MessageSquare, Zap,
} from 'lucide-react';
import { PageHeader, StatCard, StatusBadge, Badge, Avatar, EmptyState } from '../../components/ui';
import { tickets } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const statuses = ['all', 'open', 'in_progress', 'resolved', 'closed'];

export default function TicketQueue() {
  const { toast } = useApp();
  const [list, setList] = useState(tickets);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [assignee, setAssignee] = useState('all');

  const filtered = list.filter((t) => {
    const ms = filter === 'all' || t.status === filter;
    const mq = !query || t.subject.toLowerCase().includes(query.toLowerCase()) || t.id.toLowerCase().includes(query.toLowerCase());
    const ma = assignee === 'all' || (assignee === 'unassigned' ? t.assignee === 'Unassigned' : t.assignee !== 'Unassigned');
    return ms && mq && ma;
  });

  const assign = (id) => {
    setList(list.map((t) => t.id === id ? { ...t, assignee: 'Riya Kapoor', status: 'in_progress' } : t));
    toast(`${id} assigned to you`);
  };

  return (
    <div>
      <PageHeader eyebrow="Support Operations" icon={Headphones} title="Ticket Queue" subtitle="Triage, assign and resolve escalated queries."
        actions={<Link to="/admin/conversations" className="btn-ghost"><MessageSquare size={15} /> Conversation monitor</Link>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Open" value={list.filter((t) => t.status === 'open').length} icon={AlertCircle} color="amber" />
        <StatCard label="In progress" value={list.filter((t) => t.status === 'in_progress').length} icon={Clock} color="sky" />
        <StatCard label="Unassigned" value={list.filter((t) => t.assignee === 'Unassigned').length} icon={User} color="rose" />
        <StatCard label="Resolved today" value={list.filter((t) => t.status === 'resolved').length} icon={CheckCircle2} color="emerald" />
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tickets…" className="input pl-10 py-2.5" />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {statuses.map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`chip shrink-0 capitalize px-3 py-2 ${filter === s ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500'}`}>{s.replace('_', ' ')}</button>
            ))}
          </div>
          <select value={assignee} onChange={(e) => setAssignee(e.target.value)} className="text-sm rounded-xl border border-plum-200 bg-white px-3 py-2.5 text-plum-600 focus:outline-none">
            <option value="all">All assignees</option><option value="unassigned">Unassigned</option><option value="assigned">Assigned</option>
          </select>
        </div>

        {filtered.length === 0 ? <EmptyState icon={Headphones} title="Queue is clear" desc="No tickets match your filters." /> : (
          <div className="space-y-2">
            {filtered.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-plum-100 p-3.5 hover:border-blush-200 transition group">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`grid place-items-center w-9 h-9 rounded-xl shrink-0 ${t.priority === 'urgent' ? 'bg-rose-50 text-rose-500' : t.priority === 'high' ? 'bg-amber-50 text-amber-500' : 'bg-plum-50 text-plum-500'}`}>
                    <Headphones size={16} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-plum-400">{t.id}</span>
                      <StatusBadge status={t.priority} />
                      <StatusBadge status={t.status} />
                    </div>
                    <Link to={`/admin/tickets/${t.id}`} className="text-sm font-semibold text-plum-800 truncate block hover:text-blush-600 transition">{t.subject}</Link>
                    <p className="text-[10px] text-plum-400">{t.user} · {t.category} · {t.messages} msgs</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-[10px] text-plum-400">Assignee</p>
                    <p className="text-xs font-semibold text-plum-700">{t.assignee}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-plum-400 flex items-center gap-1 justify-end"><Clock size={9} /> SLA</p>
                    <p className="text-xs font-bold text-plum-700">{t.sla}</p>
                  </div>
                  {t.assignee === 'Unassigned' ? (
                    <button onClick={() => assign(t.id)} className="btn-soft text-xs py-1.5 px-3">Assign me</button>
                  ) : (
                    <Link to={`/admin/tickets/${t.id}`} className="p-2 rounded-lg hover:bg-blush-50 text-plum-300 hover:text-blush-500"><ChevronRight size={16} /></Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
