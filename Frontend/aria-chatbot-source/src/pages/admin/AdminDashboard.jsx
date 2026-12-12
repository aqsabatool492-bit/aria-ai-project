import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, MessageSquare, Ticket, TrendingUp, Bot, ShieldAlert, Activity,
  ArrowUpRight, ArrowDownRight, Clock, CheckCircle2, Zap, ChevronRight, Sparkles,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts';
import { PageHeader, StatCard, SectionCard, Badge, StatusBadge, ProgressBar } from '../../components/ui';
import { usageTrend, intentDistribution, resolutionTrend, fallbackTrend, tickets, knowledgeGaps, auditLogs } from '../../data/mock';

export default function AdminDashboard() {
  return (
    <div>
      <PageHeader eyebrow="Command Center" icon={Activity} title="System Analytics" subtitle="Real-time health of your conversational AI platform."
        actions={<>
          <span className="chip bg-emerald-50 text-emerald-600"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> All systems operational</span>
          <Link to="/admin/reports" className="btn-primary">Full report <ArrowUpRight size={15} /></Link>
        </>} />

      {/* KPI row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total users" value="1,284" delta={8.2} icon={Users} color="plum" sub="+97 this month" />
        <StatCard label="Conversations" value="2,641" delta={12.4} icon={MessageSquare} color="blush" sub="This week" />
        <StatCard label="Resolution rate" value="91.2%" delta={3.1} icon={CheckCircle2} color="emerald" sub="Auto-resolved" />
        <StatCard label="Open tickets" value="14" delta={-6.5} icon={Ticket} color="amber" sub="3 urgent" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        {/* Usage trend */}
        <SectionCard className="lg:col-span-2" title="Conversation volume" subtitle="Last 7 days · conversations vs resolved"
          action={<div className="flex items-center gap-3 text-[11px]"><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blush-500" /> Conversations</span><span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-plum-500" /> Resolved</span></div>}>
          <div className="h-64 -ml-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageTrend}>
                <defs>
                  <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f7548c" stopOpacity={0.3} /><stop offset="100%" stopColor="#f7548c" stopOpacity={0} /></linearGradient>
                  <linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9363c2" stopOpacity={0.25} /><stop offset="100%" stopColor="#9363c2" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0eaf7" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} width={30} />
                <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #efe8f7', fontSize: 12 }} />
                <Area type="monotone" dataKey="conversations" stroke="#f7548c" strokeWidth={2.5} fill="url(#a1)" />
                <Area type="monotone" dataKey="resolved" stroke="#9363c2" strokeWidth={2.5} fill="url(#a2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        {/* Intent distribution */}
        <SectionCard title="Intent distribution" subtitle="By category">
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={intentDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3}>
                  {intentDistribution.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {intentDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-xs">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                <span className="text-plum-500 flex-1">{d.name}</span>
                <span className="font-bold text-plum-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        {/* Resolution trend */}
        <SectionCard title="Resolution rate" subtitle="6-month trend">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resolutionTrend}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#ad86d4' }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} dot={{ r: 3, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge tone="emerald"><TrendingUp size={11} /> +13% since Jul</Badge>
          </div>
        </SectionCard>

        {/* Fallback trend */}
        <SectionCard title="Fallback rate" subtitle="Lower is better">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fallbackTrend}>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#ad86d4' }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="rate" fill="#f7548c" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge tone="emerald"><ArrowDownRight size={11} /> 8.3% (down from 14.2%)</Badge>
          </div>
        </SectionCard>

        {/* Agent health */}
        <SectionCard title="Agent health" subtitle="Dialogflow v2.14">
          <div className="space-y-3.5">
            {[
              { l: 'Intent accuracy', v: 94, c: 'emerald' },
              { l: 'Entity coverage', v: 88, c: 'plum' },
              { l: 'Response quality', v: 91, c: 'blush' },
              { l: 'Context retention', v: 86, c: 'amber' },
            ].map((m) => (
              <div key={m.l}>
                <div className="flex items-center justify-between text-xs mb-1"><span className="text-plum-500">{m.l}</span><span className="font-bold text-plum-800">{m.v}%</span></div>
                <ProgressBar value={m.v} color={m.c} />
              </div>
            ))}
          </div>
          <Link to="/admin/agent" className="btn-ghost w-full mt-4 text-sm"><Bot size={15} /> Manage agent</Link>
        </SectionCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        {/* Recent tickets */}
        <SectionCard title="Recent tickets" subtitle="Needs attention" action={<Link to="/admin/tickets" className="text-xs font-semibold text-blush-500 flex items-center gap-1">View queue <ChevronRight size={12} /></Link>}>
          <div className="space-y-2">
            {tickets.slice(0, 5).map((t) => (
              <Link key={t.id} to={`/admin/tickets/${t.id}`} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-plum-50 transition">
                <div className="grid place-items-center w-8 h-8 rounded-lg bg-blush-50 text-blush-500 shrink-0"><Ticket size={14} /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-plum-800 truncate">{t.subject}</p>
                  <p className="text-[10px] text-plum-400">{t.id} · {t.user}</p>
                </div>
                <StatusBadge status={t.priority} />
              </Link>
            ))}
          </div>
        </SectionCard>

        {/* Knowledge gaps */}
        <SectionCard title="Knowledge gaps" subtitle="Top fallback topics" action={<Link to="/admin/reports" className="text-xs font-semibold text-blush-500 flex items-center gap-1">Analyze <ChevronRight size={12} /></Link>}>
          <div className="space-y-2.5">
            {knowledgeGaps.slice(0, 4).map((g) => (
              <div key={g.topic} className="rounded-xl border border-plum-100 p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-semibold text-plum-800">{g.topic}</p>
                  <Badge tone={g.severity === 'high' ? 'rose' : g.severity === 'medium' ? 'amber' : 'slate'}>{g.fallbacks}</Badge>
                </div>
                <p className="text-[10px] text-plum-400">{g.suggestion}</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
