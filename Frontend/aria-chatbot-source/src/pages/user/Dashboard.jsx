import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageCircleHeart, Ticket, Star, Bookmark, ArrowRight, Sparkles, Zap,
  TrendingUp, Clock, CheckCircle2, Compass, Activity, ChevronRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader, StatCard, SectionCard, Avatar, Badge, StatusBadge, ProgressBar } from '../../components/ui';
import { conversations, tickets, activityFeed, services, usageTrend } from '../../data/mock';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const iconMap = { MessageSquare: MessageCircleHeart, Ticket, Star, Bookmark, ShieldCheck: CheckCircle2 };

export default function Dashboard() {
  const { user, savedConversations } = useApp();
  const navigate = useNavigate();
  const myConvs = conversations.filter((c) => c.userId === 'USR-1042');
  const myTickets = tickets.filter((t) => t.userId === 'USR-1042');
  const openTickets = myTickets.filter((t) => ['open', 'in_progress'].includes(t.status)).length;
  const recommended = services.slice(0, 3);

  return (
    <div>
      <PageHeader
        eyebrow="Your Dashboard"
        icon={Sparkles}
        title={`Good evening, ${user?.name?.split(' ')[0] || 'there'} 🌸`}
        subtitle="Here’s what’s happening with your conversations and requests today."
        actions={<Link to="/app/chat" className="btn-primary"><MessageCircleHeart size={16} /> Start a chat</Link>}
      />

      {/* Hero banner */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-plum-900 via-plum-800 to-blush-700 p-6 sm:p-8 text-white mb-6">
        <div className="absolute inset-0 opacity-25">
          {[...Array(4)].map((_, i) => (
            <motion.div key={i} className="absolute rounded-full bg-white/20 blur-2xl"
              style={{ width: 120 + i * 40, height: 120 + i * 40, top: `${(i * 25) % 70}%`, left: `${(i * 33) % 75}%` }}
              animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 9 + i, repeat: Infinity }} />
          ))}
        </div>
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="chip bg-white/15 text-white"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Aria is online</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Need something resolved?</h2>
            <p className="text-plum-100 mt-1.5 max-w-md text-sm">Ask Aria anything — refunds, passwords, orders, technical help. It understands context and escalates when needed.</p>
          </div>
          <div className="flex gap-2.5">
            <Link to="/app/chat" className="btn bg-white text-plum-900 hover:bg-blush-50 px-5 py-3"><MessageCircleHeart size={16} /> Chat now</Link>
            <Link to="/app/services" className="btn bg-white/15 text-white border border-white/25 hover:bg-white/25 px-5 py-3"><Compass size={16} /> Browse</Link>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Conversations" value={myConvs.length + 43} delta={12} icon={MessageCircleHeart} color="blush" sub="All time" />
        <StatCard label="Open tickets" value={openTickets} delta={-8} icon={Ticket} color="amber" sub="2 in progress" />
        <StatCard label="Avg. rating given" value="4.2" delta={5} icon={Star} color="violet" sub="Across 5 chats" />
        <StatCard label="Saved chats" value={savedConversations.length || 3} delta={0} icon={Bookmark} color="emerald" sub="Bookmarked" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Activity chart */}
          <SectionCard title="Your activity this week" subtitle="Conversations & resolutions" action={<Badge tone="emerald"><TrendingUp size={12} /> +12%</Badge>}>
            <div className="h-48 -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={usageTrend}>
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#f7548c" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="#f7548c" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9363c2" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#9363c2" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} />
                  <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #efe8f7', fontSize: 12 }} />
                  <Area type="monotone" dataKey="conversations" stroke="#f7548c" strokeWidth={2.5} fill="url(#g1)" />
                  <Area type="monotone" dataKey="resolved" stroke="#9363c2" strokeWidth={2.5} fill="url(#g2)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>

          {/* Recent conversations */}
          <SectionCard title="Recent conversations" subtitle="Pick up where you left off"
            action={<Link to="/app/history" className="text-xs font-semibold text-blush-500 hover:text-blush-600 flex items-center gap-1">View all <ArrowRight size={13} /></Link>}>
            <div className="space-y-2.5">
              {myConvs.slice(0, 4).map((c) => (
                <Link key={c.id} to={`/app/history/${c.id}`}
                  className="flex items-center gap-3 rounded-2xl p-3 hover:bg-blush-50/60 transition group">
                  <div className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-blush-100 to-plum-100 text-blush-500 shrink-0">
                    <MessageCircleHeart size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-plum-800 truncate">{c.title}</p>
                    <p className="text-xs text-plum-400">{new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · {c.messages} messages · {c.duration}</p>
                  </div>
                  {c.resolved ? <Badge tone="emerald">Resolved</Badge> : <Badge tone="amber">Open</Badge>}
                  <ChevronRight size={16} className="text-plum-300 group-hover:text-blush-500 transition" />
                </Link>
              ))}
            </div>
          </SectionCard>

          {/* Recommended services */}
          <SectionCard title="Recommended for you" subtitle="Based on your recent queries"
            action={<Link to="/app/services" className="text-xs font-semibold text-blush-500 hover:text-blush-600 flex items-center gap-1">All services <ArrowRight size={13} /></Link>}>
            <div className="grid sm:grid-cols-3 gap-3">
              {recommended.map((s) => (
                <Link key={s.id} to={`/app/services/${s.id}`} className="rounded-2xl border border-plum-100 p-4 hover:border-blush-200 hover:shadow-soft transition group">
                  <div className="grid place-items-center w-9 h-9 rounded-xl bg-blush-50 text-blush-500 mb-3 group-hover:scale-110 transition"><Sparkles size={16} /></div>
                  <p className="text-sm font-bold text-plum-800 leading-tight">{s.name}</p>
                  <p className="text-[11px] text-plum-400 mt-1 line-clamp-2">{s.tagline}</p>
                  <div className="flex items-center gap-1 mt-2 text-[11px] text-amber-500 font-semibold"><Star size={11} fill="currentColor" /> {s.rating}</div>
                </Link>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Profile card */}
          <SectionCard>
            <div className="flex flex-col items-center text-center">
              <Avatar name={user?.name} size="xl" />
              <h3 className="font-bold text-plum-900 mt-3">{user?.name}</h3>
              <p className="text-xs text-plum-400">{user?.email}</p>
              <div className="flex gap-2 mt-3">
                <Badge tone="blush">{user?.plan} plan</Badge>
                <Badge tone="emerald"><CheckCircle2 size={11} /> Verified</Badge>
              </div>
              <Link to="/app/profile" className="btn-ghost w-full mt-4">Manage profile</Link>
            </div>
          </SectionCard>

          {/* Open tickets */}
          <SectionCard title="Active tickets" action={<Link to="/app/tickets" className="text-xs font-semibold text-blush-500">View all</Link>}>
            <div className="space-y-3">
              {myTickets.filter((t) => t.status !== 'closed').slice(0, 3).map((t) => (
                <Link key={t.id} to={`/app/tickets/${t.id}`} className="block rounded-2xl border border-plum-100 p-3 hover:border-blush-200 transition">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-bold text-plum-400">{t.id}</span>
                    <StatusBadge status={t.status} />
                  </div>
                  <p className="text-sm font-semibold text-plum-800 leading-tight line-clamp-1">{t.subject}</p>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] text-plum-400"><Clock size={11} /> SLA {t.sla}</div>
                </Link>
              ))}
            </div>
          </SectionCard>

          {/* Activity feed */}
          <SectionCard title="Account activity">
            <div className="space-y-3.5">
              {activityFeed.map((a) => {
                const Icon = iconMap[a.icon] || Activity;
                return (
                  <div key={a.id} className="flex gap-3">
                    <div className={`grid place-items-center w-8 h-8 rounded-xl bg-${a.color}-50 text-${a.color}-500 shrink-0`}>
                      <Icon size={14} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-plum-700 leading-snug">{a.text}</p>
                      <p className="text-[10px] text-plum-400 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
