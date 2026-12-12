import React from 'react';
import { motion } from 'framer-motion';

export function PageHeader({ eyebrow, title, subtitle, actions, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-7"
    >
      <div>
        {eyebrow && (
          <div className="flex items-center gap-2 mb-2">
            {Icon && <span className="grid place-items-center w-7 h-7 rounded-lg bg-gradient-to-br from-blush-500 to-plum-500 text-white"><Icon size={15} /></span>}
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-blush-500">{eyebrow}</span>
          </div>
        )}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-plum-900 tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1.5 text-sm text-plum-500 max-w-2xl">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </motion.div>
  );
}

export function StatCard({ label, value, delta, icon: Icon, color = 'blush', sub }) {
  const palette = {
    blush: 'from-blush-500 to-blush-400',
    plum: 'from-plum-500 to-plum-400',
    emerald: 'from-emerald-500 to-teal-400',
    amber: 'from-amber-500 to-orange-400',
    sky: 'from-sky-500 to-cyan-400',
    violet: 'from-violet-500 to-purple-400',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card card-hover p-5 relative overflow-hidden group"
    >
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full bg-gradient-to-br ${palette[color]} opacity-10 group-hover:opacity-20 transition`} />
      <div className="flex items-start justify-between">
        <div className={`grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br ${palette[color]} text-white shadow-md`}>
          {Icon && <Icon size={20} />}
        </div>
        {delta != null && (
          <span className={`chip ${delta >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
            {delta >= 0 ? '▲' : '▼'} {Math.abs(delta)}%
          </span>
        )}
      </div>
      <p className="mt-4 text-2xl font-extrabold text-plum-900">{value}</p>
      <p className="text-sm text-plum-500 font-medium">{label}</p>
      {sub && <p className="text-xs text-plum-400 mt-1">{sub}</p>}
    </motion.div>
  );
}

export function Badge({ children, tone = 'plum' }) {
  const tones = {
    plum: 'bg-plum-100 text-plum-700',
    blush: 'bg-blush-100 text-blush-700',
    emerald: 'bg-emerald-100 text-emerald-700',
    amber: 'bg-amber-100 text-amber-700',
    rose: 'bg-rose-100 text-rose-700',
    sky: 'bg-sky-100 text-sky-700',
    slate: 'bg-slate-100 text-slate-600',
    violet: 'bg-violet-100 text-violet-700',
  };
  return <span className={`chip ${tones[tone] || tones.plum}`}>{children}</span>;
}

export function StatusBadge({ status }) {
  const map = {
    active: ['Active', 'emerald'], trained: ['Trained', 'emerald'], published: ['Published', 'emerald'],
    resolved: ['Resolved', 'emerald'], closed: ['Closed', 'slate'], reviewed: ['Reviewed', 'emerald'],
    open: ['Open', 'sky'], in_progress: ['In Progress', 'amber'], pending: ['Pending', 'amber'],
    in_review: ['In Review', 'violet'], needs_review: ['Needs Review', 'amber'], draft: ['Draft', 'slate'],
    outdated: ['Outdated', 'rose'], suspended: ['Suspended', 'rose'], urgent: ['Urgent', 'rose'],
    high: ['High', 'amber'], medium: ['Medium', 'sky'], low: ['Low', 'slate'],
  };
  const [label, tone] = map[status] || [status, 'plum'];
  return <Badge tone={tone}>{label}</Badge>;
}

export function EmptyState({ icon: Icon, title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="grid place-items-center w-16 h-16 rounded-3xl bg-blush-50 text-blush-400 mb-4">
        {Icon && <Icon size={28} />}
      </div>
      <h3 className="font-bold text-plum-800">{title}</h3>
      <p className="text-sm text-plum-400 mt-1 max-w-sm">{desc}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function SectionCard({ title, subtitle, action, children, className = '' }) {
  return (
    <div className={`card p-5 sm:p-6 ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          <div>
            {title && <h3 className="font-bold text-plum-900">{title}</h3>}
            {subtitle && <p className="text-xs text-plum-400 mt-0.5">{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function Avatar({ name, size = 'md', color = 'blush' }) {
  const initials = name?.split(' ').map((n) => n[0]).slice(0, 2).join('') || '?';
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-lg', xl: 'w-20 h-20 text-2xl' };
  const palettes = {
    blush: 'from-blush-400 to-blush-600',
    plum: 'from-plum-400 to-plum-600',
    emerald: 'from-emerald-400 to-teal-600',
    amber: 'from-amber-400 to-orange-500',
    sky: 'from-sky-400 to-cyan-600',
  };
  return (
    <div className={`${sizes[size]} rounded-2xl bg-gradient-to-br ${palettes[color]} text-white grid place-items-center font-bold shrink-0 shadow-sm`}>
      {initials}
    </div>
  );
}

export function ProgressBar({ value, color = 'blush' }) {
  const palettes = {
    blush: 'from-blush-500 to-blush-400',
    plum: 'from-plum-500 to-plum-400',
    emerald: 'from-emerald-500 to-teal-400',
    amber: 'from-amber-500 to-orange-400',
  };
  return (
    <div className="h-2 w-full rounded-full bg-plum-100 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`h-full rounded-full bg-gradient-to-r ${palettes[color]}`}
      />
    </div>
  );
}
