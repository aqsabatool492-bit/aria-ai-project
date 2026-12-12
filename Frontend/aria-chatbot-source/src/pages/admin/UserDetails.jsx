import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, ShieldCheck, UserX, UserCheck,
  MessageSquare, Ticket, Activity, Ban, KeyRound, Trash2, Save, Clock,
} from 'lucide-react';
import { users, conversations, tickets } from '../../data/mock';
import { PageHeader, SectionCard, Avatar, Badge, StatusBadge, StatCard } from '../../components/ui';
import { useApp } from '../../context/AppContext';

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useApp();
  const user = users.find((u) => u.id === id) || users[0];
  const [status, setStatus] = useState(user.status);
  const [role, setRole] = useState(user.role);
  const userConvs = conversations.filter((c) => c.userId === user.id);
  const userTickets = tickets.filter((t) => t.userId === user.id);

  return (
    <div>
      <button onClick={() => navigate('/admin/users')} className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-5">
        <ArrowLeft size={16} /> Back to users
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="space-y-5">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-6 text-center">
            <Avatar name={user.name} size="xl" color={user.role === 'admin' ? 'plum' : 'blush'} />
            <h2 className="font-extrabold text-plum-900 mt-3 text-lg">{user.name}</h2>
            <p className="text-xs text-plum-400">{user.id}</p>
            <div className="flex justify-center gap-2 mt-3">
              <StatusBadge status={status} />
              <Badge tone="plum">{role}</Badge>
            </div>
            <div className="mt-4 space-y-2 text-left">
              {[
                { icon: Mail, v: user.email },
                { icon: Phone, v: '+1 (415) 555-0' + user.id.slice(-3) },
                { icon: MapPin, v: 'San Francisco, CA' },
                { icon: Calendar, v: `Joined ${new Date(user.joined).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}` },
              ].map((r, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-plum-500">
                  <r.icon size={14} className="text-plum-300 shrink-0" /> <span className="truncate">{r.v}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <SectionCard title="Access control">
            <div className="space-y-3">
              <div>
                <label className="label">Role</label>
                <select value={role} onChange={(e) => setRole(e.target.value)} className="input py-2.5">
                  <option value="user">User</option><option value="agent">Support Agent</option><option value="admin">Administrator</option>
                </select>
              </div>
              <div>
                <label className="label">Account status</label>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setStatus('active')} className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${status === 'active' ? 'bg-emerald-500 text-white' : 'bg-plum-50 text-plum-500'}`}><UserCheck size={13} /> Active</button>
                  <button onClick={() => setStatus('suspended')} className={`py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${status === 'suspended' ? 'bg-rose-500 text-white' : 'bg-plum-50 text-plum-500'}`}><UserX size={13} /> Suspend</button>
                </div>
              </div>
              <button onClick={() => toast('User settings saved')} className="btn-primary w-full text-sm"><Save size={14} /> Save changes</button>
              <button onClick={() => toast('Password reset email sent', 'info')} className="btn-ghost w-full text-sm"><KeyRound size={14} /> Send password reset</button>
            </div>
          </SectionCard>
        </div>

        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Conversations" value={user.conversations} icon={MessageSquare} color="blush" />
            <StatCard label="Tickets" value={user.tickets} icon={Ticket} color="amber" />
            <StatCard label="Plan" value={user.plan} icon={ShieldCheck} color="plum" />
          </div>

          <SectionCard title="Recent conversations" subtitle="Activity monitoring">
            {userConvs.length ? (
              <div className="space-y-2">
                {userConvs.map((c) => (
                  <Link key={c.id} to={`/admin/conversations`} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-plum-50 transition">
                    <div className="grid place-items-center w-8 h-8 rounded-lg bg-blush-50 text-blush-500"><MessageSquare size={14} /></div>
                    <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-plum-800 truncate">{c.title}</p><p className="text-[10px] text-plum-400">{new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {c.messages} messages</p></div>
                    {c.resolved ? <Badge tone="emerald">Resolved</Badge> : <Badge tone="amber">Open</Badge>}
                  </Link>
                ))}
              </div>
            ) : <p className="text-sm text-plum-400 py-4 text-center">No conversations recorded.</p>}
          </SectionCard>

          <SectionCard title="Tickets" subtitle="Support history">
            {userTickets.length ? (
              <div className="space-y-2">
                {userTickets.map((t) => (
                  <Link key={t.id} to={`/admin/tickets/${t.id}`} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-plum-50 transition">
                    <div className="grid place-items-center w-8 h-8 rounded-lg bg-amber-50 text-amber-500"><Ticket size={14} /></div>
                    <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-plum-800 truncate">{t.subject}</p><p className="text-[10px] text-plum-400">{t.id} · {t.category}</p></div>
                    <StatusBadge status={t.status} />
                  </Link>
                ))}
              </div>
            ) : <p className="text-sm text-plum-400 py-4 text-center">No tickets raised.</p>}
          </SectionCard>

          <SectionCard title="Activity timeline">
            <div className="relative pl-6">
              <div className="absolute left-2 top-2 bottom-2 w-px bg-plum-100" />
              {[
                { t: 'Last active', d: new Date(user.lastActive).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }), icon: Activity },
                { t: 'Account verified', d: user.verified ? 'Email verified' : 'Pending verification', icon: ShieldCheck },
                { t: 'Account created', d: new Date(user.joined).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), icon: Calendar },
              ].map((a, i) => (
                <div key={i} className="relative mb-4 last:mb-0">
                  <div className="absolute -left-[18px] grid place-items-center w-6 h-6 rounded-full bg-plum-50 text-plum-500 ring-4 ring-white"><a.icon size={12} /></div>
                  <p className="text-sm font-medium text-plum-700">{a.t}</p>
                  <p className="text-[11px] text-plum-400">{a.d}</p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
