import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Star, Clock, Sparkles, MessageCircleHeart, ChevronDown, CheckCircle2,
  CreditCard, UserCog, Wrench, Package, ShieldCheck, RotateCcw, KeyRound, Truck,
  Repeat, Plug, BadgeDollarSign, FileLock2, Undo2, Bug, ReceiptText, Lightbulb, Ticket,
} from 'lucide-react';
import { services, categories } from '../../data/mock';
import { Badge, SectionCard } from '../../components/ui';

const iconMap = {
  CreditCard, UserCog, Wrench, Package, ShieldCheck, RotateCcw, KeyRound, Truck,
  Repeat, Plug, BadgeDollarSign, FileLock2, Undo2, Bug, ReceiptText, Lightbulb, Sparkles,
};
const catColor = {
  blush: 'from-blush-500 to-blush-400', plum: 'from-plum-500 to-plum-400',
  sky: 'from-sky-500 to-cyan-400', amber: 'from-amber-500 to-orange-400',
  emerald: 'from-emerald-500 to-teal-400', violet: 'from-violet-500 to-purple-400',
};

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find((s) => s.id === id) || services[0];
  const cat = categories.find((c) => c.id === service.category);
  const Icon = iconMap[service.icon] || Sparkles;
  const [openFaq, setOpenFaq] = useState(0);
  const related = services.filter((s) => s.category === service.category && s.id !== service.id).slice(0, 3);

  return (
    <div>
      <button onClick={() => navigate('/app/services')} className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-5">
        <ArrowLeft size={16} /> Back to services
      </button>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Hero */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-plum-900 via-plum-800 to-blush-700 p-6 sm:p-8 text-white">
            <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-blush-400/30 blur-3xl" />
            <div className="relative">
              <div className="flex items-start gap-4">
                <div className={`grid place-items-center w-16 h-16 rounded-3xl bg-gradient-to-br ${catColor[cat?.color] || catColor.blush} text-white shadow-lg shrink-0`}>
                  <Icon size={30} />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <Badge tone="blush">{cat?.name}</Badge>
                    <span className="chip bg-white/15 text-white"><Star size={11} fill="currentColor" /> {service.rating}</span>
                    <span className="chip bg-white/15 text-white"><Clock size={11} /> {service.avgTime}</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold">{service.name}</h1>
                  <p className="text-plum-100 mt-1.5 text-sm max-w-lg">{service.tagline}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 mt-5">
                <Link to="/app/chat" className="btn bg-white text-plum-900 hover:bg-blush-50"><MessageCircleHeart size={16} /> Ask Aria about this</Link>
                <Link to="/app/tickets/new" className="btn bg-white/15 text-white border border-white/25 hover:bg-white/25"><Ticket size={16} /> Raise a ticket</Link>
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <SectionCard title="About this service">
            <p className="text-sm text-plum-600 leading-relaxed">{service.desc}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {service.tags.map((t) => <span key={t} className="chip bg-plum-50 text-plum-500">#{t}</span>)}
            </div>
          </SectionCard>

          {/* Steps */}
          <SectionCard title="How it works" subtitle="Follow these steps, or let Aria do it for you.">
            <div className="space-y-3">
              {service.steps.map((step, i) => (
                <div key={i} className="flex gap-3">
                  <div className="grid place-items-center w-8 h-8 rounded-xl bg-gradient-to-br from-blush-500 to-plum-500 text-white text-sm font-bold shrink-0">{i + 1}</div>
                  <div className="flex-1 pt-1.5">
                    <p className="text-sm text-plum-700">{step}</p>
                  </div>
                  {i < service.steps.length - 1 && <div className="w-px bg-plum-100 ml-4 hidden" />}
                </div>
              ))}
            </div>
          </SectionCard>

          {/* FAQs */}
          <SectionCard title="Frequently asked questions">
            <div className="space-y-2">
              {service.faqs.map((f, i) => (
                <div key={i} className="rounded-2xl border border-plum-100 overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-plum-50/50 transition">
                    <span className="text-sm font-semibold text-plum-800">{f.q}</span>
                    <ChevronDown size={16} className={`text-plum-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="px-4 pb-3">
                      <p className="text-sm text-plum-500 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <SectionCard title="Service snapshot">
            <div className="space-y-3">
              {[
                { l: 'Category', v: cat?.name },
                { l: 'Avg. resolution', v: service.avgTime },
                { l: 'Rating', v: `${service.rating} / 5` },
                { l: 'Popularity', v: `${service.popularity}%` },
                { l: 'Status', v: 'Active' },
              ].map((r) => (
                <div key={r.l} className="flex items-center justify-between text-sm">
                  <span className="text-plum-400">{r.l}</span>
                  <span className="font-semibold text-plum-800">{r.v}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-emerald-50 p-3 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500" />
              <p className="text-xs text-emerald-700 font-medium">Handled by Aria automatically</p>
            </div>
          </SectionCard>

          <SectionCard title="Related services">
            <div className="space-y-2">
              {related.length ? related.map((r) => {
                const RIcon = iconMap[r.icon] || Sparkles;
                return (
                  <Link key={r.id} to={`/app/services/${r.id}`} className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-blush-50 transition">
                    <div className="grid place-items-center w-9 h-9 rounded-xl bg-blush-50 text-blush-500"><RIcon size={16} /></div>
                    <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-plum-800 truncate">{r.name}</p><p className="text-[11px] text-plum-400">{r.rating}★ · {r.avgTime}</p></div>
                  </Link>
                );
              }) : <p className="text-sm text-plum-400">No related services.</p>}
            </div>
          </SectionCard>

          <div className="card p-5 bg-gradient-to-br from-blush-50 to-plum-50 border-blush-100">
            <Sparkles size={20} className="text-blush-500 mb-2" />
            <p className="font-bold text-plum-900 text-sm">Still stuck?</p>
            <p className="text-xs text-plum-500 mt-1 mb-3">Aria can walk you through this step by step, or escalate to a human.</p>
            <Link to="/app/chat" className="btn-primary w-full text-sm"><MessageCircleHeart size={15} /> Chat with Aria</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
