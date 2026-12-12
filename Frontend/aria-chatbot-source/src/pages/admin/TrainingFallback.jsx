import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain, ShieldAlert, TrendingDown, TrendingUp, Play, RefreshCw, Settings2,
  AlertTriangle, CheckCircle2, Sparkles, Zap, ChevronRight, Save, Bot,
} from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { PageHeader, SectionCard, Badge, StatCard, ProgressBar } from '../../components/ui';
import { fallbackTrend, knowledgeGaps } from '../../data/mock';
import { useApp } from '../../context/AppContext';

export default function TrainingFallback() {
  const { toast } = useApp();
  const [training, setTraining] = useState(false);
  const [threshold, setThreshold] = useState(0.6);
  const [autoEscalate, setAutoEscalate] = useState(true);
  const [fallbackMsg, setFallbackMsg] = useState('Hmm, I’m not fully sure I understood that one. 🤔 I don’t want to give you the wrong answer — I can connect you with a human specialist, or you can try rephrasing.');

  const runTraining = () => {
    setTraining(true);
    setTimeout(() => { setTraining(false); toast('Agent retrained successfully · v2.15 🎀'); }, 2200);
  };

  return (
    <div>
      <PageHeader eyebrow="Dialogflow Agent" icon={Brain} title="Training & Fallback" subtitle="Monitor fallbacks, spot knowledge gaps and configure agent behaviour."
        actions={<button onClick={runTraining} disabled={training} className="btn-primary">
          {training ? <><RefreshCw size={15} className="animate-spin" /> Training…</> : <><Play size={15} /> Retrain agent</>}
        </button>} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Fallback rate" value="8.3%" delta={-5.9} icon={ShieldAlert} color="rose" sub="Down from 14.2%" />
        <StatCard label="Fallback hits" value="1,240" delta={-12} icon={AlertTriangle} color="amber" sub="This week" />
        <StatCard label="Agent version" value="v2.14" icon={Bot} color="plum" sub="Last trained Dec 10" />
        <StatCard label="Training phrases" value="255" delta={6} icon={Sparkles} color="emerald" sub="Across 12 intents" />
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mb-5">
        <SectionCard className="lg:col-span-2" title="Fallback trend" subtitle="Weekly fallback rate — lower is better">
          <div className="h-52 -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fallbackTrend}>
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#ad86d4' }} />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Bar dataKey="rate" fill="#f7548c" radius={[8, 8, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge tone="emerald"><TrendingDown size={11} /> Improving steadily</Badge>
            <span className="text-[11px] text-plum-400">Target: under 10%</span>
          </div>
        </SectionCard>

        <SectionCard title="Agent configuration">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-plum-600">Confidence threshold</label>
                <span className="text-xs font-bold text-plum-800">{(threshold * 100).toFixed(0)}%</span>
              </div>
              <input type="range" min="0.3" max="0.95" step="0.05" value={threshold} onChange={(e) => setThreshold(parseFloat(e.target.value))}
                className="w-full accent-blush-500" />
              <p className="text-[10px] text-plum-400 mt-1">Below this, Aria triggers fallback.</p>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-plum-50 p-3">
              <div><p className="text-xs font-semibold text-plum-800">Auto-escalate</p><p className="text-[10px] text-plum-400">Open ticket after 2 fallbacks</p></div>
              <button onClick={() => setAutoEscalate(!autoEscalate)} className={`relative w-11 h-6 rounded-full transition ${autoEscalate ? 'bg-emerald-500' : 'bg-plum-200'}`}>
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition ${autoEscalate ? 'left-5.5 left-[22px]' : 'left-0.5'}`} />
              </button>
            </div>
            <div>
              <label className="label">Fallback message</label>
              <textarea value={fallbackMsg} onChange={(e) => setFallbackMsg(e.target.value)} rows={4} className="input resize-none text-xs" />
            </div>
            <button onClick={() => toast('Agent configuration saved')} className="btn-primary w-full text-sm"><Save size={14} /> Save config</button>
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Knowledge gap identification" subtitle="Topics where Aria falls back most — fix these to improve coverage"
        action={<Badge tone="rose"><AlertTriangle size={11} /> 5 gaps detected</Badge>}>
        <div className="space-y-2.5">
          {knowledgeGaps.map((g, i) => (
            <motion.div key={g.topic} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-plum-100 p-3.5 hover:border-blush-200 transition">
              <div className={`grid place-items-center w-9 h-9 rounded-xl shrink-0 ${g.severity === 'high' ? 'bg-rose-50 text-rose-500' : g.severity === 'medium' ? 'bg-amber-50 text-amber-500' : 'bg-plum-50 text-plum-500'}`}>
                <AlertTriangle size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-plum-800">{g.topic}</p>
                  <Badge tone={g.severity === 'high' ? 'rose' : g.severity === 'medium' ? 'amber' : 'slate'}>{g.severity}</Badge>
                </div>
                <p className="text-[11px] text-plum-400 mt-0.5">{g.suggestion}</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-bold text-plum-800">{g.fallbacks}</p>
                  <p className={`text-[10px] font-semibold ${g.trend.startsWith('+') ? 'text-rose-500' : 'text-emerald-500'}`}>{g.trend}</p>
                </div>
                <button onClick={() => toast('Gap added to training queue')} className="btn-soft text-xs py-1.5 px-3">Fix <ChevronRight size={12} /></button>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
