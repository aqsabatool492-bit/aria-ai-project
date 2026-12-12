import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search, Star, Clock, ArrowRight, Sparkles, Compass, Filter, X,
  CreditCard, UserCog, Wrench, Package, ShieldCheck, RotateCcw, KeyRound,
  Truck, Repeat, Plug, BadgeDollarSign, FileLock2, Undo2, Bug, ReceiptText, Lightbulb,
} from 'lucide-react';
import { PageHeader, Badge, SectionCard } from '../../components/ui';
import { services, categories } from '../../data/mock';

const iconMap = {
  CreditCard, UserCog, Wrench, Package, ShieldCheck, RotateCcw, KeyRound, Truck,
  Repeat, Plug, BadgeDollarSign, FileLock2, Undo2, Bug, ReceiptText, Lightbulb, Sparkles,
};

const catColor = {
  blush: 'from-blush-500 to-blush-400', plum: 'from-plum-500 to-plum-400',
  sky: 'from-sky-500 to-cyan-400', amber: 'from-amber-500 to-orange-400',
  emerald: 'from-emerald-500 to-teal-400', violet: 'from-violet-500 to-purple-400',
};

export default function ServiceDirectory() {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [sort, setSort] = useState('popular');

  const filtered = useMemo(() => {
    let list = services.filter((s) => {
      const matchCat = activeCat === 'all' || s.category === activeCat;
      const q = query.toLowerCase();
      const matchQ = !q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q) || s.tags.some((t) => t.includes(q));
      return matchCat && matchQ;
    });
    if (sort === 'popular') list = [...list].sort((a, b) => b.popularity - a.popularity);
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [query, activeCat, sort]);

  return (
    <div>
      <PageHeader eyebrow="Service Discovery" icon={Compass} title="Find the right service, fast"
        subtitle="Browse 12 intelligent services or search in plain language — Aria will point you to the right place." />

      {/* Search hero */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-plum-900 via-plum-800 to-blush-700 p-6 sm:p-8 mb-6 text-white">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-blush-400/30 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="text-xl sm:text-2xl font-extrabold mb-1">What do you need help with?</h2>
          <p className="text-plum-100 text-sm mb-4">Try “refund”, “password”, “track order” or “API”.</p>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-plum-300" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services…"
              className="w-full rounded-2xl bg-white/95 text-ink pl-11 pr-10 py-3.5 text-sm focus:outline-none focus:ring-4 focus:ring-white/30" />
            {query && <button onClick={() => setQuery('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-plum-400"><X size={16} /></button>}
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {['refund', 'password', 'order', 'api', 'pricing'].map((t) => (
              <button key={t} onClick={() => setQuery(t)} className="chip bg-white/15 text-white hover:bg-white/25 transition">#{t}</button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-5">
        <button onClick={() => setActiveCat('all')}
          className={`chip shrink-0 px-4 py-2 ${activeCat === 'all' ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white shadow-glow' : 'bg-white text-plum-600 border border-plum-200'}`}>
          <Sparkles size={13} /> All services
        </button>
        {categories.map((c) => {
          const Icon = iconMap[c.icon] || Sparkles;
          return (
            <button key={c.id} onClick={() => setActiveCat(c.id)}
              className={`chip shrink-0 px-4 py-2 ${activeCat === c.id ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white shadow-glow' : 'bg-white text-plum-600 border border-plum-200 hover:border-blush-200'}`}>
              <Icon size={13} /> {c.name}
            </button>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-plum-500"><span className="font-bold text-plum-800">{filtered.length}</span> services found</p>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-plum-400" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="text-sm rounded-xl border border-plum-200 bg-white px-3 py-1.5 text-plum-600 focus:outline-none focus:ring-2 focus:ring-blush-100">
            <option value="popular">Most popular</option>
            <option value="rating">Highest rated</option>
            <option value="name">A–Z</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="grid place-items-center w-16 h-16 rounded-3xl bg-blush-50 text-blush-400 mx-auto mb-4"><Search size={28} /></div>
          <h3 className="font-bold text-plum-800">No services match “{query}”</h3>
          <p className="text-sm text-plum-400 mt-1">Try a different keyword or ask Aria directly.</p>
          <Link to="/app/chat" className="btn-primary mt-4">Ask Aria instead</Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s, i) => {
            const Icon = iconMap[s.icon] || Sparkles;
            const cat = categories.find((c) => c.id === s.category);
            return (
              <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                <Link to={`/app/services/${s.id}`} className="card card-hover p-5 block h-full group">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br ${catColor[cat?.color] || catColor.blush} text-white shadow-md group-hover:scale-110 transition`}>
                      <Icon size={22} />
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-500"><Star size={13} fill="currentColor" /> {s.rating}</div>
                  </div>
                  <h3 className="font-bold text-plum-900 group-hover:text-blush-600 transition">{s.name}</h3>
                  <p className="text-xs text-plum-400 mt-1 line-clamp-2 leading-relaxed">{s.tagline}</p>
                  <div className="flex items-center gap-3 mt-3 text-[11px] text-plum-400">
                    <span className="flex items-center gap-1"><Clock size={11} /> {s.avgTime}</span>
                    <span className="flex items-center gap-1"><Sparkles size={11} /> {s.popularity}% popular</span>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-plum-50">
                    <Badge tone={cat?.color || 'blush'}>{cat?.name}</Badge>
                    <span className="text-xs font-semibold text-blush-500 flex items-center gap-1 group-hover:gap-2 transition-all">Open <ArrowRight size={13} /></span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Recommendations */}
      <SectionCard className="mt-6" title="Recommended for you" subtitle="Based on your recent conversations">
        <div className="grid sm:grid-cols-3 gap-3">
          {services.slice(0, 3).map((s) => (
            <Link key={s.id} to={`/app/services/${s.id}`} className="flex items-center gap-3 rounded-2xl bg-blush-50/50 p-3 hover:bg-blush-50 transition">
              <div className="grid place-items-center w-9 h-9 rounded-xl bg-white text-blush-500 shadow-sm"><Sparkles size={16} /></div>
              <div className="min-w-0"><p className="text-sm font-semibold text-plum-800 truncate">{s.name}</p><p className="text-[11px] text-plum-400">{s.avgTime} · {s.rating}★</p></div>
            </Link>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
