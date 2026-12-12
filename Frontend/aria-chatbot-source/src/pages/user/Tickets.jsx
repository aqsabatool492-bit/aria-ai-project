import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ticket, Plus, Search, Clock, ChevronRight, Filter, MessageSquare, AlertCircle } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge, Badge, EmptyState } from '../../components/ui';
import { tickets } from '../../data/mock';

const statusFilters = ['all', 'open', 'in_progress', 'resolved', 'closed'];

export default function Tickets() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const myTickets = tickets.filter((t) => t.userId === 'USR-1042');
  const filtered = myTickets.filter((t) => {
    const matchS = filter === 'all' || t.status === filter;
    const matchQ = !query || t.subject.toLowerCase().includes(query.toLowerCase()) || t.id.toLowerCase().includes(query.toLowerCase());
    return matchS && matchQ;
  });

  return (
    <div>
      <PageHeader eyebrow="Support" icon={Ticket} title="My Tickets" subtitle="Track every escalated query from open to resolved."
        actions={<Link to="/app/tickets/new" className="btn-primary"><Plus size={16} /> New ticket</Link>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total tickets" value={myTickets.length} icon={Ticket} color="blush" />
        <StatCard label="Open" value={myTickets.filter((t) => t.status === 'open').length} icon={AlertCircle} color="amber" />
        <StatCard label="In progress" value={myTickets.filter((t) => t.status === 'in_progress').length} icon={Clock} color="sky" />
        <StatCard label="Resolved" value={myTickets.filter((t) => ['resolved', 'closed'].includes(t.status)).length} icon={MessageSquare} color="emerald" />
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by subject or ticket ID…" className="input pl-10 py-2.5" />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {statusFilters.map((s) => (
              <button key={s} onClick={() => setFilter(s)}
                className={`chip shrink-0 capitalize px-3 py-2 ${filter === s ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500 hover:bg-plum-100'}`}>
                {s.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Ticket} title="No tickets here" desc="When Aria can’t resolve something, a ticket will appear here."
            action={<Link to="/app/tickets/new" className="btn-primary"><Plus size={15} /> Create a ticket</Link>} />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((t, i) => (
              <motion.div key={t.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link to={`/app/tickets/${t.id}`} className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-plum-100 p-4 hover:border-blush-200 hover:shadow-soft transition group">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="grid place-items-center w-10 h-10 rounded-xl bg-blush-50 text-blush-500 shrink-0"><Ticket size={18} /></div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-plum-400">{t.id}</span>
                        <StatusBadge status={t.priority} />
                      </div>
                      <p className="text-sm font-semibold text-plum-800 truncate group-hover:text-blush-600 transition">{t.subject}</p>
                      <p className="text-[11px] text-plum-400 mt-0.5">{t.category} · {t.messages} messages · Updated {new Date(t.updated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="text-right">
                      <StatusBadge status={t.status} />
                      <p className="text-[10px] text-plum-400 mt-1 flex items-center gap-1 justify-end"><Clock size={10} /> {t.sla}</p>
                    </div>
                    <ChevronRight size={18} className="text-plum-300 group-hover:text-blush-500 transition" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
