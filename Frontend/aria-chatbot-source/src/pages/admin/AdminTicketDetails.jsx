import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Ticket, Clock, User, MessageSquare, Send, CheckCircle2, Circle,
  AlertCircle, Bot, ArrowUpRight, UserPlus, ChevronDown, ShieldAlert,
} from 'lucide-react';
import { tickets } from '../../data/mock';
import { StatusBadge, Badge, SectionCard, Avatar } from '../../components/ui';
import { useApp } from '../../context/AppContext';

const agents = ['Riya Kapoor', 'Dev Patel', 'Unassigned'];

export default function AdminTicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useApp();
  const ticket = tickets.find((t) => t.id === id) || tickets[0];
  const [status, setStatus] = useState(ticket.status);
  const [assignee, setAssignee] = useState(ticket.assignee);
  const [reply, setReply] = useState('');
  const [replies, setReplies] = useState([
    { from: 'user', name: ticket.user, text: 'Hi, I’ve been waiting on this for a while now. Any update?', time: 'Dec 8, 10:24 AM' },
    { from: 'agent', name: 'Riya Kapoor', text: 'Hi! I’ve picked this up and I’m checking with our payment provider now. I’ll update you within a few hours. 💜', time: 'Dec 8, 11:05 AM' },
    { from: 'user', name: ticket.user, text: 'Thank you! It’s been 9 days since I first reported it.', time: 'Dec 8, 2:20 PM' },
  ]);

  const send = () => {
    if (!reply.trim()) return;
    setReplies([...replies, { from: 'agent', name: 'Riya Kapoor', text: reply, time: 'Just now' }]);
    setReply('');
    toast('Reply sent to user');
  };

  const timeline = [
    { l: 'Ticket created', t: 'Dec 8, 10:24 AM', done: true, d: 'Escalated from chatbot' },
    { l: 'Assigned', t: 'Dec 8, 10:31 AM', done: true, d: assignee },
    { l: 'Investigation', t: 'Dec 8, 11:05 AM', done: true, d: 'Checking gateway logs' },
    { l: 'Resolution', t: 'Pending', done: status === 'resolved' || status === 'closed', d: 'Awaiting confirmation' },
  ];

  return (
    <div>
      <button onClick={() => navigate('/admin/tickets')} className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-5">
        <ArrowLeft size={16} /> Back to queue
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold text-plum-400">{ticket.id}</span>
              <StatusBadge status={status} />
              <StatusBadge status={ticket.priority} />
              <Badge tone="plum">{ticket.category}</Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-plum-900">{ticket.subject}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-plum-400">
              <span className="flex items-center gap-1.5"><User size={13} /> {ticket.user}</span>
              <span className="flex items-center gap-1.5"><Clock size={13} /> SLA {ticket.sla}</span>
              <span className="flex items-center gap-1.5"><Bot size={13} /> {ticket.intent} · {(ticket.confidence * 100).toFixed(0)}%</span>
            </div>
          </motion.div>

          <SectionCard title="Conversation" subtitle="Full thread with the user">
            <div className="space-y-4 mb-4">
              {replies.map((r, i) => (
                <div key={i} className={`flex gap-2.5 ${r.from === 'agent' ? 'flex-row-reverse' : ''}`}>
                  <Avatar name={r.name} size="sm" color={r.from === 'agent' ? 'plum' : 'blush'} />
                  <div className={`max-w-[80%] ${r.from === 'agent' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${r.from === 'agent' ? 'bg-gradient-to-br from-plum-600 to-plum-500 text-white rounded-tr-md' : 'bg-plum-50 text-plum-800 rounded-tl-md'}`}>{r.text}</div>
                    <span className="text-[10px] text-plum-300 mt-1 px-1">{r.name} · {r.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-end gap-2 pt-3 border-t border-plum-100">
              <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={1} placeholder="Reply to user…" className="input resize-none flex-1 py-2.5" />
              <button onClick={send} className="btn-primary h-[42px] w-[42px] p-0"><Send size={16} /></button>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-5">
          <SectionCard title="Manage ticket">
            <div className="space-y-3">
              <div>
                <label className="label">Status</label>
                <select value={status} onChange={(e) => { setStatus(e.target.value); toast(`Status → ${e.target.value}`); }} className="input py-2.5">
                  <option value="open">Open</option><option value="in_progress">In Progress</option><option value="resolved">Resolved</option><option value="closed">Closed</option>
                </select>
              </div>
              <div>
                <label className="label">Assignee</label>
                <select value={assignee} onChange={(e) => { setAssignee(e.target.value); toast(`Assigned to ${e.target.value}`); }} className="input py-2.5">
                  {agents.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <button onClick={() => toast('Escalated to Tier 2', 'info')} className="btn-ghost w-full text-sm"><ArrowUpRight size={14} /> Escalate to Tier 2</button>
              <button onClick={() => { setStatus('resolved'); toast('Ticket resolved 🎀'); }} className="btn-primary w-full text-sm"><CheckCircle2 size={14} /> Mark resolved</button>
            </div>
          </SectionCard>

          <SectionCard title="Resolution timeline">
            <div className="relative pl-6">
              <div className="absolute left-2 top-2 bottom-2 w-px bg-plum-100" />
              {timeline.map((t, i) => (
                <div key={i} className="relative mb-4 last:mb-0">
                  <div className={`absolute -left-[18px] grid place-items-center w-6 h-6 rounded-full ring-4 ring-white ${t.done ? 'bg-emerald-500 text-white' : 'bg-plum-100 text-plum-400'}`}>
                    {t.done ? <CheckCircle2 size={13} /> : <Circle size={11} />}
                  </div>
                  <p className={`text-sm font-semibold ${t.done ? 'text-plum-800' : 'text-plum-400'}`}>{t.l}</p>
                  <p className="text-[11px] text-plum-400">{t.t} · {t.d}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="card p-4 bg-amber-50 border-amber-200">
            <div className="flex items-start gap-2">
              <ShieldAlert size={16} className="text-amber-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-bold text-amber-800">Escalated from chatbot</p>
                <p className="text-[11px] text-amber-600 mt-0.5">Aria fell back twice before escalating. Consider adding training phrases for this topic.</p>
                <Link to="/admin/agent" className="text-[11px] font-semibold text-amber-700 mt-1 inline-flex items-center gap-1">Fix knowledge gap <ArrowUpRight size={10} /></Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
