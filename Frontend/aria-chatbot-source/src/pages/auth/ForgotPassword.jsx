import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Mail, ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import AnimatedBackground from '../../components/AnimatedBackground';
import Toasts from '../../components/Toasts';
import { useApp } from '../../context/AppContext';

export default function ForgotPassword() {
  const { toast } = useApp();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email) { toast('Enter your email address', 'error'); return; }
    setSent(true);
    toast('Reset link sent — check your inbox 💌');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <AnimatedBackground />
      <Toasts />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <Link to="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-plum-500 hover:text-blush-500 mb-6">
          <ArrowLeft size={16} /> Back to sign in
        </Link>
        <div className="card p-7 sm:p-8">
          {!sent ? (
            <>
              <div className="grid place-items-center w-14 h-14 rounded-3xl bg-blush-50 text-blush-500 mb-5"><Mail size={26} /></div>
              <h2 className="text-2xl font-extrabold text-plum-900">Forgot your password?</h2>
              <p className="text-sm text-plum-400 mt-1 mb-6">No worries — enter your email and we’ll send a secure reset link.</p>
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="label">Email address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input pl-10" placeholder="you@example.com" />
                  </div>
                </div>
                <button type="submit" className="btn-primary w-full py-3"><Send size={16} /> Send reset link</button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
                className="grid place-items-center w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 mx-auto mb-5">
                <CheckCircle2 size={32} />
              </motion.div>
              <h2 className="text-2xl font-extrabold text-plum-900">Check your inbox</h2>
              <p className="text-sm text-plum-400 mt-2 mb-6">
                We sent a reset link to <span className="font-semibold text-plum-700">{email}</span>. It expires in 30 minutes.
              </p>
              <button onClick={() => setSent(false)} className="btn-ghost w-full">Didn’t get it? Resend</button>
              <Link to="/login" className="btn-primary w-full mt-3">Back to sign in</Link>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
