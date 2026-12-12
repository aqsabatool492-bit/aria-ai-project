import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Check, X, Plus, Save, Lock } from 'lucide-react';
import { PageHeader, SectionCard, Badge, Avatar } from '../../components/ui';
import { roles, users } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const allPerms = [
  { k: 'users.manage', l: 'Manage users' },
  { k: 'content.manage', l: 'Manage content' },
  { k: 'agent.manage', l: 'Manage agent' },
  { k: 'tickets.manage', l: 'Manage tickets' },
  { k: 'conversations.view', l: 'View conversations' },
  { k: 'reports.view', l: 'View reports' },
  { k: 'audit.view', l: 'View audit logs' },
  { k: 'chat.use', l: 'Use chat' },
  { k: 'services.view', l: 'View services' },
  { k: 'tickets.create', l: 'Create tickets' },
];

export default function Roles() {
  const { toast } = useApp();
  const [matrix, setMatrix] = useState(() => {
    const m = {};
    roles.forEach((r) => { m[r.key] = new Set(r.perms); });
    return m;
  });

  const toggle = (roleKey, perm) => {
    setMatrix((prev) => {
      const next = { ...prev, [roleKey]: new Set(prev[roleKey]) };
      if (next[roleKey].has(perm)) next[roleKey].delete(perm); else next[roleKey].add(perm);
      return next;
    });
  };

  return (
    <div>
      <PageHeader eyebrow="User Governance" icon={ShieldCheck} title="Roles & Permissions" subtitle="Define what each role can see and do across the platform."
        actions={<button onClick={() => toast('Permissions saved')} className="btn-primary"><Save size={15} /> Save matrix</button>} />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {roles.map((r) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-5">
            <div className="flex items-center justify-between mb-2">
              <div className={`grid place-items-center w-10 h-10 rounded-xl bg-${r.color}-50 text-${r.color}-500`}><ShieldCheck size={18} /></div>
              <Badge tone={r.color}>{r.users} users</Badge>
            </div>
            <p className="font-bold text-plum-900">{r.name}</p>
            <p className="text-[11px] text-plum-400 mt-1 leading-relaxed">{r.desc}</p>
          </motion.div>
        ))}
      </div>

      <SectionCard title="Permission matrix" subtitle="Click any cell to grant or revoke access">
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr className="border-b border-plum-100">
                <th className="table-head">Permission</th>
                {roles.map((r) => <th key={r.key} className="table-head text-center capitalize">{r.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {allPerms.map((p) => (
                <tr key={p.k} className="border-b border-plum-50 hover:bg-plum-50/30">
                  <td className="table-cell">
                    <p className="font-semibold text-plum-800 text-sm">{p.l}</p>
                    <p className="text-[10px] text-plum-400 font-mono">{p.k}</p>
                  </td>
                  {roles.map((r) => {
                    const has = matrix[r.key]?.has(p.k);
                    return (
                      <td key={r.key} className="table-cell text-center">
                        <button onClick={() => toggle(r.key, p.k)}
                          className={`grid place-items-center w-7 h-7 rounded-lg mx-auto transition ${has ? 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200' : 'bg-plum-50 text-plum-300 hover:bg-plum-100'}`}>
                          {has ? <Check size={14} /> : <X size={13} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard className="mt-5" title="Team members" subtitle="People with elevated access">
        <div className="grid sm:grid-cols-2 gap-2.5">
          {users.filter((u) => ['admin', 'agent'].includes(u.role)).map((u) => (
            <div key={u.id} className="flex items-center gap-3 rounded-2xl border border-plum-100 p-3">
              <Avatar name={u.name} size="sm" color="plum" />
              <div className="flex-1 min-w-0"><p className="text-sm font-semibold text-plum-800 truncate">{u.name}</p><p className="text-[11px] text-plum-400 truncate">{u.email}</p></div>
              <Badge tone={u.role === 'admin' ? 'blush' : 'sky'}>{u.role}</Badge>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
