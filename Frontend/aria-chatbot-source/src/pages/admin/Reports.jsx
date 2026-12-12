import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, Download, TrendingUp, TrendingDown, Star, ShieldAlert, CheckCircle2,
  MessageSquare, Clock, FileText, Calendar, ArrowUpRight,
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend,
} from 'recharts';
import { PageHeader, StatCard, SectionCard, Badge, ProgressBar } from '../../components/ui';
import { usageTrend, resolutionTrend, fallbackTrend, satisfactionTrend, intentDistribution, knowledgeGaps } from '../../data/mock';
import { useApp } from '../../context/AppContext';

export default function Reports() {
  const { toast } = useApp();
  const [range, setRange] = useState('30d');

  return (
    <div>
      <PageHeader eyebrow="Quality Assurance" icon={BarChart3} title="Reports & Analytics" subtitle="Chatbot performance, fallback trends and service quality."
        actions={<>
          <select value={range} onChange={(e) => setRange(e.target.value)} className="text-sm rounded-xl border border-plum-200 bg-white px-3 py-2.5 text-plum-600 focus:outline-none">
            <option value="7d">Last 7 days</option><option value="30d">Last 30 days</option><option value="90d">Last 90 days</option>
          </select>
          <button onClick={() => toast('Report exported as PDF')} className="btn-primary"><Download size={15} /> Export</button>
        </>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Resolution rate" value="91.2%" delta={3.1} icon={CheckCircle2} color="emerald" />
        <StatCard label="Avg. satisfaction" value="4.6" delta={2.2} icon={Star} color="amber" />
        <StatCard label="Fallback rate" value="8.3%" delta={-5.9} icon={ShieldAlert} color="rose" />
        <StatCard label="Avg. response" value="1.4s" delta={-8} icon={Clock} color="plum" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <SectionCard className="lg:col-span-2" title="Conversation & resolution volume" subtitle="Daily breakdown">
          <div className="h-64 -ml-3">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageTrend}>
                <defs>
                  <linearGradient id="r1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#f7548c" stopOpacity={0.3} /><stop offset="100%" stopColor="#f7548c" stopOpacity={0} /></linearGradient>
                  <linearGradient id="r2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9363c2" stopOpacity={0.25} /><stop offset="100%" stopColor="#9363c2" stopOpacity={0} /></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0eaf7" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} width={30} />
                <Tooltip contentStyle={{ borderRadius: 14, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="conversations" name="Conversations" stroke="#f7548c" strokeWidth={2.5} fill="url(#r1)" />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#9363c2" strokeWidth={2.5} fill="url(#r2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Intent mix" subtitle="Share by category">
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={intentDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3}>
                  {intentDistribution.map((e) => <Cell key={e.name} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1 mt-1">
            {intentDistribution.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-[11px]">
                <span className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                <span className="text-plum-500 flex-1">{d.name}</span><span className="font-bold text-plum-800">{d.value}%</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <SectionCard title="Resolution rate trend" subtitle="Monthly">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={resolutionTrend}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#ad86d4' }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={3} dot={{ r: 3, fill: '#10b981' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
        <SectionCard title="Fallback trend" subtitle="Weekly">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fallbackTrend}>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#ad86d4' }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="rate" fill="#f7548c" radius={[6, 6, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
        <SectionCard title="Satisfaction score" subtitle="Monthly average">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={satisfactionTrend}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#ad86d4' }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Line type="monotone" dataKey="score" stroke="#f59e0b" strokeWidth={3} dot={{ r: 3, fill: '#f59e0b' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <SectionCard title="Service quality scorecard" subtitle="Per category">
          <div className="space-y-3">
            {[
              { l: 'Billing', v: 94, c: 'emerald' }, { l: 'Account', v: 91, c: 'plum' },
              { l: 'Orders', v: 88, c: 'blush' }, { l: 'Technical', v: 79, c: 'amber' },
              { l: 'Product', v: 85, c: 'sky' },
            ].map((s) => (
              <div key={s.l}>
                <div className="flex items-center justify-between text-xs mb-1"><span className="text-plum-500">{s.l}</span><span className="font-bold text-plum-800">{s.v}%</span></div>
                <ProgressBar value={s.v} color={s.c} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Knowledge gaps" subtitle="Top fallback topics to address">
          <div className="space-y-2">
            {knowledgeGaps.map((g) => (
              <div key={g.topic} className="flex items-center gap-3 rounded-xl border border-plum-100 p-2.5">
                <div className={`grid place-items-center w-8 h-8 rounded-lg shrink-0 ${g.severity === 'high' ? 'bg-rose-50 text-rose-500' : g.severity === 'medium' ? 'bg-amber-50 text-amber-500' : 'bg-plum-50 text-plum-500'}`}><ShieldAlert size={14} /></div>
                <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-plum-800 truncate">{g.topic}</p><p className="text-[10px] text-plum-400 truncate">{g.suggestion}</p></div>
                <div className="text-right"><p className="text-xs font-bold text-plum-800">{g.fallbacks}</p><p className={`text-[9px] font-semibold ${g.trend.startsWith('+') ? 'text-rose-500' : 'text-emerald-500'}`}>{g.trend}</p></div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
