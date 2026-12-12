import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, MessageCircleHeart, Bot, Zap } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AnimatedBackground from '../../components/AnimatedBackground';
import Toasts from '../../components/Toasts';

export default function Login() {
  const { login, toast } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('aanya.sharma@example.com');
  const [password, setPassword] = useState('demo1234');
  const [show, setShow] = useState(false);
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email || !password) { toast('Please fill in all fields', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      login(email, role);
      toast(`Welcome back! Signed in as ${role === 'admin' ? 'Administrator' : 'User'}`);
      navigate(role === 'admin' ? '/admin' : '/app/dashboard');
    }, 700);
  };

  return (
    <div className="min-h-screen flex">
      <AnimatedBackground />
      <Toasts />

      {/* Left brand panel */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-plum-900 via-plum-800 to-blush-700" />
        <div className="absolute inset-0 opacity-30">
          {[...Array(6)].map((_, i) => (
            <motion.div key={i} className="absolute rounded-full bg-white/10 blur-2xl"
              style={{ width: 120 + i * 40, height: 120 + i * 40, top: `${(i * 19) % 80}%`, left: `${(i * 27) % 80}%` }}
              animate={{ y: [0, -30, 0], scale: [1, 1.1, 1] }} transition={{ duration: 10 + i * 2, repeat: Infinity }} />
          ))}
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid place-items-center w-11 h-11 rounded-2xl bg-white/15 backdrop-blur border border-white/20"><Sparkles size={22} /></div>
            <div>
              <p className="font-extrabold text-xl leading-none">Aria</p>
              <p className="text-[10px] uppercase tracking-widest text-blush-200">AI Service Assistant</p>
            </div>
          </Link>

          <div>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-4xl xl:text-5xl font-extrabold leading-tight">
              Conversations that<br /><span className="text-blush-300">actually resolve.</span>
            </motion.h1>
            <p className="mt-4 text-plum-100 max-w-md leading-relaxed">
              A Dialogflow-powered assistant that understands intent, remembers context, and knows when to bring in a human.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {[
                { icon: Bot, label: '12 intents', sub: 'trained' },
                { icon: Zap, label: '91%', sub: 'resolved' },
                { icon: MessageCircleHeart, label: '4.6★', sub: 'satisfaction' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-3">
                  <s.icon size={18} className="text-blush-300 mb-2" />
                  <p className="font-bold text-sm">{s.label}</p>
                  <p className="text-[11px] text-plum-200">{s.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-plum-300">© 2026 Aria · Semester Project · AI Chatbot using Dialogflow</p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2.5 mb-8 justify-center">
            <div className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-blush-500 to-plum-500 text-white"><Sparkles size={20} /></div>
            <p className="font-extrabold text-xl text-plum-900">Aria</p>
          </div>

          <div className="card p-7 sm:p-8">
            <h2 className="text-2xl font-extrabold text-plum-900">Welcome back 👋</h2>
            <p className="text-sm text-plum-400 mt-1 mb-6">Sign in to continue your conversations.</p>

            {/* Role toggle */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-plum-50 mb-5">
              {[{ k: 'user', l: 'User Portal' }, { k: 'admin', l: 'Admin Console' }].map((r) => (
                <button key={r.k} onClick={() => setRole(r.k)}
                  className={`py-2 rounded-xl text-sm font-semibold transition ${role === r.k ? 'bg-white shadow-sm text-plum-800' : 'text-plum-400'}`}>
                  {r.l}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="label">Email address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input pl-10" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="label mb-0">Password</label>
                  <Link to="/forgot-password" className="text-xs font-semibold text-blush-500 hover:text-blush-600">Forgot?</Link>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                  <input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="input pl-10 pr-10" placeholder="••••••••" />
                  <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-plum-300 hover:text-plum-500">
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-plum-500 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-plum-300 text-blush-500 focus:ring-blush-200" />
                Keep me signed in
              </label>

              <button type="submit" disabled={loading} className="btn-primary w-full py-3">
                {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Signing in…</span> : <>Sign in <ArrowRight size={16} /></>}
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="h-px flex-1 bg-plum-100" /><span className="text-xs text-plum-300">or</span><div className="h-px flex-1 bg-plum-100" />
            </div>

            <button onClick={() => { login('aanya.sharma@example.com', 'user'); navigate('/app/dashboard'); }}
              className="btn-ghost w-full py-3">
              <ShieldCheck size={16} /> Continue with demo account
            </button>

            <p className="text-center text-sm text-plum-400 mt-6">
              New here? <Link to="/register" className="font-semibold text-blush-500 hover:text-blush-600">Create an account</Link>
            </p>
          </div>

          <p className="text-center text-xs text-plum-300 mt-5">
            Demo credentials are pre-filled — just hit sign in.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
