import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mail, Lock, User, Eye, EyeOff, ArrowRight, Check, Phone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import AnimatedBackground from '../../components/AnimatedBackground';
import Toasts from '../../components/Toasts';

export default function Register() {
  const { login, toast } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [show, setShow] = useState(false);
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const strength = Math.min(4, [form.password.length >= 8, /[A-Z]/.test(form.password), /\d/.test(form.password), /[^A-Za-z0-9]/.test(form.password)].filter(Boolean).length);

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast('Please complete the required fields', 'error'); return; }
    if (form.password !== form.confirm) { toast('Passwords do not match', 'error'); return; }
    if (!agree) { toast('Please accept the terms to continue', 'error'); return; }
    setLoading(true);
    setTimeout(() => {
      login(form.email, 'user');
      toast('Account created! Welcome to Aria 🎀');
      navigate('/app/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <AnimatedBackground />
      <Toasts />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-lg">
        <Link to="/" className="flex items-center gap-2.5 mb-6 justify-center">
          <div className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shadow-glow"><Sparkles size={20} /></div>
          <p className="font-extrabold text-xl text-plum-900">Aria</p>
        </Link>

        <div className="card p-7 sm:p-8">
          <h2 className="text-2xl font-extrabold text-plum-900">Create your account ✨</h2>
          <p className="text-sm text-plum-400 mt-1 mb-6">Join thousands chatting smarter with Aria.</p>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Full name</label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                <input value={form.name} onChange={set('name')} className="input pl-10" placeholder="Aanya Sharma" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                  <input type="email" value={form.email} onChange={set('email')} className="input pl-10" placeholder="you@example.com" />
                </div>
              </div>
              <div>
                <label className="label">Phone <span className="text-plum-300 normal-case">(optional)</span></label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                  <input value={form.phone} onChange={set('phone')} className="input pl-10" placeholder="+1 555 000 0000" />
                </div>
              </div>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                <input type={show ? 'text' : 'password'} value={form.password} onChange={set('password')} className="input pl-10 pr-10" placeholder="Create a strong password" />
                <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-plum-300 hover:text-plum-500">
                  {show ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <div className="flex gap-1.5 mt-2">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full transition ${i < strength ? (strength <= 2 ? 'bg-amber-400' : 'bg-emerald-400') : 'bg-plum-100'}`} />
                ))}
              </div>
            </div>
            <div>
              <label className="label">Confirm password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                <input type={show ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} className="input pl-10" placeholder="Repeat your password" />
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-sm text-plum-500 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 rounded border-plum-300 text-blush-500 focus:ring-blush-200" />
              <span>I agree to the <span className="font-semibold text-blush-500">Terms of Service</span> and <span className="font-semibold text-blush-500">Privacy Policy</span>.</span>
            </label>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Creating…</span> : <>Create account <ArrowRight size={16} /></>}
            </button>
          </form>

          <p className="text-center text-sm text-plum-400 mt-6">
            Already have an account? <Link to="/login" className="font-semibold text-blush-500 hover:text-blush-600">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
