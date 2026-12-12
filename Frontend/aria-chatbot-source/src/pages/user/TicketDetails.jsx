import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Ticket, Clock, User, MessageSquare, Send, CheckCircle2, Circle,
  AlertCircle, Paperclip, Star, ChevronRight, Bot,
} from 'lucide-react';
import { tickets } from '../../data/mock';
import { StatusBadge, Badge, SectionCard, Avatar } from '../../components/ui';
import { useApp } from '../../context/AppContext';

const timeline = [
  { status: 'created', label: 'Ticket created', time: 'Dec 8, 10:24 AM', done: true, desc: 'Escalated from chat by Aria' },
  { status: 'assigned', label: 'Assigned to Riya Kapoor', time: 'Dec 8, 10:31 AM', done: true, desc: 'Support specialist' },
  { status: 'in_progress', label: 'Investigation started', time: 'Dec 8, 11:05 AM', done: true, desc: 'Checking payment gateway logs' },
  { status: 'resolved', label: 'Awaiting resolution', time: 'Pending', done: false, desc: 'Refund confirmation from bank' },
];

export default function TicketDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useApp();
  const ticket = tickets.find((t) => t.id === id) || tickets[0];
  const [reply, setReply] = useState('');
  const [replies, setReplies] = useState([
    { from: 'agent', name: 'Riya Kapoor', text: 'Hi Aanya! I’ve picked up your ticket. I can see the duplicate charge and I’m checking with our payment provider now. I’ll update you within a few hours. 💜', time: 'Dec 8, 11:05 AM' },
    { from: 'user', name: 'Aanya Sharma', text: 'Thank you! It’s been 9 days since I first reported it.', time: 'Dec 8, 2:20 PM' },
    { from: 'agent', name: 'Riya Kapoor', text: 'I completely understand the frustration. I’ve escalated the refund to priority and you should see it within 48 hours.', time: 'Dec 11, 9:10 AM' },
  ]);

  const sendReply = () => {
    if (!reply.trim()) return;
    setReplies([...replies, { from: 'user', name: 'Aanya Sharma', text: reply, time: 'Just now' }]);
    setReply('');
    toast('Reply sent to support');
  };

  return (
    <div>
      <button onClick={() => navigate('/app/tickets')} className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-5">
        <ArrowLeft size={16} /> Back to tickets
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold text-plum-400">{ticket.id}</span>
              <StatusBadge status={ticket.status} />
              <StatusBadge status={ticket.priority} />
              <Badge tone="plum">{ticket.category}</Badge>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-plum-900">{ticket.subject}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-plum-400">
              <span className="flex items-center gap-1.5"><User size={13} /> {ticket.assignee}</span>
              <span className="flex items-center gap-1.5"><Clock size={13} /> SLA {ticket.sla}</span>
              <span className="flex items-center gap-1.5"><MessageSquare size={13} /> {ticket.messages} messages</span>
              <span className="flex items-center gap-1.5"><Bot size={13} /> Intent: {ticket.intent}</span>
            </div>
          </motion.div>

          {/* Conversation */}
          <SectionCard title="Conversation" subtitle="Chat with your support specialist">
            <div className="space-y-4 mb-4">
              {replies.map((r, i) => (
                <div key={i} className={`flex gap-2.5 ${r.from === 'user' ? 'flex-row-reverse' : ''}`}>
                  <Avatar name={r.name} size="sm" color={r.from === 'user' ? 'blush' : 'plum'} />
                  <div className={`max-w-[80%] ${r.from === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <div className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${r.from === 'user' ? 'bg-gradient-to-br from-blush-500 to-plum-500 text-white rounded-tr-md' : 'bg-plum-50 text-plum-800 rounded-tl-md'}`}>
                      {r.text}
                    </div>
                    <span className="text-[10px] text-plum-300 mt-1 px-1">{r.name} · {r.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-end gap-2 pt-3 border-t border-plum-100">
              <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={1} placeholder="Write a reply…" className="input resize-none flex-1 py-2.5" />
              <button onClick={sendReply} className="btn-primary h-[42px] w-[42px] p-0"><Send size={16} /></button>
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <SectionCard title="Resolution timeline">
            <div className="relative pl-6">
              <div className="absolute left-2 top-2 bottom-2 w-px bg-plum-100" />
              {timeline.map((t, i) => (
                <div key={i} className="relative mb-4 last:mb-0">
                  <div className={`absolute -left-[18px] grid place-items-center w-6 h-6 rounded-full ring-4 ring-white ${t.done ? 'bg-emerald-500 text-white' : 'bg-plum-100 text-plum-400'}`}>
                    {t.done ? <CheckCircle2 size={13} /> : <Circle size={11} />}
                  </div>
                  <p className={`text-sm font-semibold ${t.done ? 'text-plum-800' : 'text-plum-400'}`}>{t.label}</p>
                  <p className="text-[11px] text-plum-400">{t.time}</p>
                  <p className="text-[11px] text-plum-400 mt-0.5">{t.desc}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Ticket details">
            <div className="space-y-2.5 text-sm">
              {[
                { l: 'Created', v: new Date(ticket.created).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) },
                { l: 'Channel', v: 'Chatbot escalation' },
                { l: 'Assignee', v: ticket.assignee },
                { l: 'Confidence', v: `${(ticket.confidence * 100).toFixed(0)}%` },
                { l: 'Category', v: ticket.category },
              ].map((r) => (
                <div key={r.l} className="flex items-center justify-between">
                  <span className="text-plum-400">{r.l}</span>
                  <span className="font-semibold text-plum-800">{r.v}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <div className="card p-5 bg-gradient-to-br from-blush-50 to-plum-50 border-blush-100">
            <Star size={20} className="text-blush-500 mb-2" />
            <p className="font-bold text-plum-900 text-sm">How did we do?</p>
            <p className="text-xs text-plum-500 mt-1 mb-3">Rate this ticket’s resolution once it’s closed.</p>
            <Link to="/app/feedback" className="btn-primary w-full text-sm"><Star size={15} /> Leave feedback</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
