import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ScrollText, Search, ShieldCheck, AlertTriangle, Info, Database, Filter,
  Download, Clock, User, Activity, Zap, ChevronRight,
} from 'lucide-react';
import { PageHeader, StatCard, SectionCard, Badge, Avatar } from '../../components/ui';
import { auditLogs } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const sevTone = { info: 'sky', warning: 'amber', critical: 'rose' };
const sevIcon = { info: Info, warning: AlertTriangle, critical: AlertTriangle };

export default function AuditLogs() {
  const { toast } = useApp();
  const [query, setQuery] = useState('');
  const [sev, setSev] = useState('all');

  const filtered = auditLogs.filter((l) => {
    const mq = !query || l.action.toLowerCase().includes(query.toLowerCase()) || l.actor.toLowerCase().includes(query.toLowerCase()) || l.target.toLowerCase().includes(query.toLowerCase());
    const ms = sev === 'all' || l.severity === sev;
    return mq && ms;
  });

  return (
    <div>
      <PageHeader eyebrow="Quality Assurance" icon={ScrollText} title="Audit Logs" subtitle="Immutable record of every admin action — full accountability."
        actions={<button onClick={() => toast('Audit log exported')} className="btn-primary"><Download size={15} /> Export log</button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total events" value="8,420" icon={ScrollText} color="plum" sub="Last 30 days" />
        <StatCard label="Admin actions" value="1,284" icon={ShieldCheck} color="blush" />
        <StatCard label="Warnings" value="42" icon={AlertTriangle} color="amber" />
        <StatCard label="Critical" value="3" icon={Zap} color="rose" />
      </div>

      <div className="card p-4 mb-5 bg-gradient-to-r from-plum-900 to-plum-800 text-white">
        <div className="flex items-center gap-3">
          <div className="grid place-items-center w-10 h-10 rounded-xl bg-white/15"><Database size={18} /></div>
          <div className="flex-1">
            <p className="text-sm font-bold">Audit trail is active</p>
            <p className="text-[11px] text-plum-200">Database triggers capture every INSERT, UPDATE and DELETE on sensitive tables — tamper-proof and timestamped.</p>
          </div>
          <Badge tone="emerald"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live</Badge>
        </div>
      </div>

      <div className="card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by action, actor or target…" className="input pl-9 py-2.5 text-sm" />
          </div>
          <div className="flex gap-1.5">
            {['all', 'info', 'warning', 'critical'].map((s) => (
              <button key={s} onClick={() => setSev(s)} className={`chip px-3 py-2 capitalize ${sev === s ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-500'}`}>{s}</button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full min-w-[760px]">
            <thead>
              <tr className="border-b border-plum-100">
                <th className="table-head">Event</th>
                <th className="table-head">Actor</th>
                <th className="table-head">Action</th>
                <th className="table-head">Target</th>
                <th className="table-head">Severity</th>
                <th className="table-head">Time</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l, i) => {
                const Icon = sevIcon[l.severity];
                return (
                  <tr key={l.id}
                    className="border-b border-plum-50 hover:bg-plum-50/40 transition">
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <div className={`grid place-items-center w-7 h-7 rounded-lg bg-${sevTone[l.severity]}-50 text-${sevTone[l.severity]}-500`}><Icon size={13} /></div>
                        <span className="text-[10px] font-mono text-plum-400">{l.id}</span>
                      </div>
                    </td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <Avatar name={l.actor} size="sm" color={l.role === 'system' ? 'sky' : 'plum'} />
                        <div><p className="text-xs font-semibold text-plum-800">{l.actor}</p><p className="text-[10px] text-plum-400 capitalize">{l.role}</p></div>
                      </div>
                    </td>
                    <td className="table-cell"><code className="text-[11px] font-mono text-plum-600 bg-plum-50 px-2 py-0.5 rounded">{l.action}</code></td>
                    <td className="table-cell">
                      <p className="text-xs font-semibold text-plum-800">{l.target}</p>
                      <p className="text-[10px] text-plum-400">{l.detail}</p>
                    </td>
                    <td className="table-cell"><Badge tone={sevTone[l.severity]}>{l.severity}</Badge></td>
                    <td className="table-cell">
                      <p className="text-[11px] text-plum-600">{new Date(l.time).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                      <p className="text-[10px] text-plum-400">{new Date(l.time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })} · {l.ip}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between mt-4 text-xs text-plum-400">
          <span>Showing {filtered.length} of {auditLogs.length} events</span>
          <div className="flex gap-1">
            <button className="px-3 py-1.5 rounded-lg bg-plum-50 text-plum-500">Prev</button>
            <button className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-blush-500 to-plum-500 text-white">1</button>
            <button className="px-3 py-1.5 rounded-lg bg-plum-50 text-plum-500">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
