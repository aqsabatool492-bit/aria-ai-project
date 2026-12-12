import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, MessageCircleHeart, ArrowRight, Bot, Zap, ShieldCheck, Compass,
  Ticket, History, Star, BarChart3, Users, BookOpen, Headphones, Check,
} from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';

const features = [
  { icon: MessageCircleHeart, title: 'Context-aware chat', desc: 'Dialogflow contexts keep the conversation flowing naturally across turns.', color: 'from-blush-500 to-blush-400' },
  { icon: Compass, title: 'Smart service discovery', desc: 'Find the right service with intelligent search and recommendations.', color: 'from-plum-500 to-plum-400' },
  { icon: Ticket, title: 'Seamless escalation', desc: 'Unresolved? Aria opens a tracked ticket and brings in a human.', color: 'from-amber-500 to-orange-400' },
  { icon: BarChart3, title: 'Deep analytics', desc: 'Resolution rates, fallback trends and knowledge gaps at a glance.', color: 'from-emerald-500 to-teal-400' },
  { icon: ShieldCheck, title: 'Full audit trail', desc: 'Every admin action logged for complete accountability.', color: 'from-sky-500 to-cyan-400' },
  { icon: Star, title: 'Feedback loop', desc: 'Rate responses and flag issues to continuously improve the agent.', color: 'from-violet-500 to-purple-400' },
];

const modules = [
  { icon: MessageCircleHeart, label: 'AI Assistant' }, { icon: Compass, label: 'Services' },
  { icon: Ticket, label: 'Tickets' }, { icon: History, label: 'History' },
  { icon: Star, label: 'Feedback' }, { icon: BarChart3, label: 'Analytics' },
  { icon: Users, label: 'User Governance' }, { icon: BookOpen, label: 'Knowledge' },
  { icon: Bot, label: 'Agent Manager' }, { icon: Headphones, label: 'Support Ops' },
];

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden">
      <AnimatedBackground />

      {/* Nav */}
      <header className="sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mt-4 flex items-center justify-between rounded-3xl glass px-4 sm:px-6 py-3 shadow-soft">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shadow-glow"><Sparkles size={20} /></div>
              <div>
                <p className="font-extrabold text-plum-900 leading-none text-lg">Aria</p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-blush-400">AI Assistant</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center gap-1">
              {['Features', 'Modules', 'How it works'].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} className="px-4 py-2 text-sm font-medium text-plum-600 hover:text-blush-600 rounded-xl hover:bg-white/60 transition">{l}</a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <Link to="/login" className="btn-ghost hidden sm:inline-flex">Sign in</Link>
              <Link to="/register" className="btn-primary">Get started <ArrowRight size={15} /></Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-blush-200 px-4 py-1.5 text-xs font-semibold text-blush-600 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Powered by Dialogflow · Live demo
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold leading-[1.05] tracking-tight text-plum-900">
              Your services,<br />
              <span className="gradient-text">answered beautifully.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="mt-6 text-lg text-plum-500 max-w-lg leading-relaxed">
              Aria is a conversational AI that understands what you need, remembers the context, and resolves your service queries — or hands you to a human, gracefully.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register" className="btn-primary px-7 py-3.5 text-base">Start chatting free <ArrowRight size={18} /></Link>
              <Link to="/login" className="btn-ghost px-7 py-3.5 text-base"><Bot size={18} /> Try the demo</Link>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="mt-10 flex items-center gap-6">
              {[{ v: '91%', l: 'Auto-resolved' }, { v: '4.6★', l: 'Satisfaction' }, { v: '<2s', l: 'Response' }].map((s) => (
                <div key={s.l}>
                  <p className="text-2xl font-extrabold text-plum-900">{s.v}</p>
                  <p className="text-xs text-plum-400 font-medium">{s.l}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Chat preview card */}
          <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}
            className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-blush-300/40 to-plum-300/40 blur-3xl rounded-full" />
            <div className="relative card p-5 sm:p-6 max-w-md mx-auto">
              <div className="flex items-center gap-3 pb-4 border-b border-plum-100">
                <div className="relative">
                  <div className="grid place-items-center w-11 h-11 rounded-2xl bg-gradient-to-br from-blush-500 to-plum-500 text-white"><Bot size={22} /></div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-plum-900 text-sm">Aria</p>
                  <p className="text-[11px] text-emerald-500 font-medium">Online · replies instantly</p>
                </div>
                <Sparkles size={18} className="text-blush-400" />
              </div>
              <div className="space-y-3 py-4">
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
                  className="max-w-[85%] rounded-2xl rounded-tl-md bg-plum-50 px-4 py-2.5 text-sm text-plum-700">
                  Hi! 👋 I’m Aria. How can I help you today?
                </motion.div>
                <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.9 }}
                  className="max-w-[85%] ml-auto rounded-2xl rounded-tr-md bg-gradient-to-br from-blush-500 to-plum-500 px-4 py-2.5 text-sm text-white">
                  I was charged twice this month 😕
                </motion.div>
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}
                  className="max-w-[90%] rounded-2xl rounded-tl-md bg-plum-50 px-4 py-2.5 text-sm text-plum-700">
                  I see a duplicate $29.00 charge on Dec 3. Want me to file a refund? 💸
                </motion.div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
                  className="flex flex-wrap gap-2 pt-1">
                  {['Yes, refund it', 'How long?', 'Talk to human'].map((q) => (
                    <span key={q} className="chip bg-white border border-blush-200 text-blush-600">{q}</span>
                  ))}
                </motion.div>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-plum-50 px-4 py-2.5">
                <span className="text-sm text-plum-300 flex-1">Type a message…</span>
                <div className="grid place-items-center w-8 h-8 rounded-xl bg-gradient-to-br from-blush-500 to-plum-500 text-white"><ArrowRight size={15} /></div>
              </div>
            </div>
            {/* floating badges */}
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-2 top-16 card px-3 py-2 flex items-center gap-2 shadow-soft">
              <div className="grid place-items-center w-7 h-7 rounded-lg bg-emerald-50 text-emerald-500"><Check size={14} /></div>
              <div><p className="text-[10px] text-plum-400">Intent</p><p className="text-xs font-bold text-plum-800">refund.request</p></div>
            </motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-2 bottom-20 card px-3 py-2 flex items-center gap-2 shadow-soft">
              <div className="grid place-items-center w-7 h-7 rounded-lg bg-blush-50 text-blush-500"><Zap size={14} /></div>
              <div><p className="text-[10px] text-plum-400">Confidence</p><p className="text-xs font-bold text-plum-800">94%</p></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blush-500 mb-3">Why Aria</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-plum-900">Everything a modern assistant should be</h2>
          <p className="mt-3 text-plum-500">Twelve modules, one seamless experience — from first hello to full resolution.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="card card-hover p-6 group">
              <div className={`grid place-items-center w-12 h-12 rounded-2xl bg-gradient-to-br ${f.color} text-white shadow-md mb-4 group-hover:scale-110 transition`}>
                <f.icon size={22} />
              </div>
              <h3 className="font-bold text-plum-900 mb-1.5">{f.title}</h3>
              <p className="text-sm text-plum-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modules marquee */}
      <section id="modules" className="py-16">
        <div className="text-center max-w-2xl mx-auto mb-10 px-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blush-500 mb-3">12 Modules</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-plum-900">A complete service ecosystem</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto px-5">
          {modules.map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
              className="flex items-center gap-2 rounded-2xl bg-white/70 backdrop-blur border border-plum-100 px-4 py-2.5 shadow-sm hover:shadow-soft hover:-translate-y-0.5 transition">
              <m.icon size={16} className="text-blush-500" />
              <span className="text-sm font-semibold text-plum-700">{m.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="card p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-blush-100/60 blur-3xl" />
          <div className="relative grid lg:grid-cols-3 gap-8">
            {[
              { n: '01', t: 'Ask naturally', d: 'Type your question in plain language. Aria detects intent and extracts key details.' },
              { n: '02', t: 'Get a real answer', d: 'Context-aware responses guide you step by step — no menus, no dead ends.' },
              { n: '03', t: 'Escalate if needed', d: 'If Aria isn’t sure, it opens a tracked ticket and brings in a human specialist.' },
            ].map((s) => (
              <div key={s.n}>
                <p className="text-5xl font-extrabold gradient-text mb-3">{s.n}</p>
                <h3 className="font-bold text-plum-900 text-lg mb-1.5">{s.t}</h3>
                <p className="text-sm text-plum-500 leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="relative rounded-4xl overflow-hidden bg-gradient-to-br from-plum-900 via-plum-800 to-blush-700 p-10 sm:p-16 text-center text-white">
          <div className="absolute inset-0 opacity-20">
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} className="absolute rounded-full bg-white/20 blur-2xl"
                style={{ width: 100 + i * 50, height: 100 + i * 50, top: `${(i * 23) % 80}%`, left: `${(i * 31) % 80}%` }}
                animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8 + i, repeat: Infinity }} />
            ))}
          </div>
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to meet Aria?</h2>
            <p className="mt-3 text-plum-100 max-w-lg mx-auto">Create a free account and start a conversation in seconds. No credit card, no setup.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/register" className="btn bg-white text-plum-900 hover:bg-blush-50 px-7 py-3.5 text-base">Create free account <ArrowRight size={18} /></Link>
              <Link to="/login" className="btn bg-white/15 text-white border border-white/25 hover:bg-white/25 px-7 py-3.5 text-base">Sign in</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-plum-100 py-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="grid place-items-center w-8 h-8 rounded-xl bg-gradient-to-br from-blush-500 to-plum-500 text-white"><Sparkles size={16} /></div>
            <p className="font-bold text-plum-800">Aria</p>
          </div>
          <p className="text-xs text-plum-400">Semester Project · AI Chatbot using Dialogflow · © 2026</p>
          <div className="flex gap-4 text-xs font-medium text-plum-500">
            <Link to="/login" className="hover:text-blush-500">Sign in</Link>
            <Link to="/register" className="hover:text-blush-500">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
