import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, MessageSquare, AlertTriangle, Lightbulb, Send, CheckCircle2,
  ThumbsUp, ThumbsDown, Sparkles, ChevronRight, Ticket,
} from 'lucide-react';
import { PageHeader, SectionCard, Badge, StatusBadge } from '../../components/ui';
import { conversations } from '../../data/mock';
import { useApp } from '../../context/AppContext';

const types = [
  { k: 'rating', l: 'Rate a response', icon: Star, desc: 'Tell us how Aria did', color: 'blush' },
  { k: 'incorrect', l: 'Report incorrect info', icon: AlertTriangle, desc: 'Flag a wrong answer', color: 'amber' },
  { k: 'suggestion', l: 'Submit a suggestion', icon: Lightbulb, desc: 'Ideas to improve Aria', color: 'plum' },
];

export default function Feedback() {
  const { toast } = useApp();
  const [type, setType] = useState('rating');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [conv, setConv] = useState(conversations[0].id);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (type === 'rating' && !rating) { toast('Please select a star rating', 'error'); return; }
    if (!comment.trim()) { toast('Please add a short comment', 'error'); return; }
    setSubmitted(true);
    toast('Thank you! Your feedback was submitted 🎀');
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-8 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="grid place-items-center w-20 h-20 rounded-full bg-emerald-50 text-emerald-500 mx-auto mb-5">
            <CheckCircle2 size={40} />
          </motion.div>
          <h2 className="text-2xl font-extrabold text-plum-900">Feedback received! 💜</h2>
          <p className="text-sm text-plum-400 mt-2">Your input helps Aria get smarter every day. You can track it under My Feedback.</p>
          <div className="flex gap-2 mt-6">
            <button onClick={() => { setSubmitted(false); setRating(0); setComment(''); }} className="btn-ghost flex-1">Submit another</button>
            <Link to="/app/feedback/my" className="btn-primary flex-1">View my feedback</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader eyebrow="Feedback Center" icon={Star} title="Help Aria improve" subtitle="Rate responses, flag mistakes or share ideas — every bit counts."
        actions={<Link to="/app/feedback/my" className="btn-ghost">My feedback <ChevronRight size={15} /></Link>} />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <form onSubmit={submit} className="space-y-5">
            {/* Type selector */}
            <div className="grid sm:grid-cols-3 gap-3">
              {types.map((t) => (
                <button type="button" key={t.k} onClick={() => setType(t.k)}
                  className={`card p-4 text-left transition ${type === t.k ? 'ring-2 ring-blush-300 border-blush-200' : 'hover:border-blush-200'}`}>
                  <div className={`grid place-items-center w-10 h-10 rounded-xl mb-2.5 ${type === t.k ? 'bg-gradient-to-br from-blush-500 to-plum-500 text-white' : 'bg-plum-50 text-plum-400'}`}>
                    <t.icon size={18} />
                  </div>
                  <p className="text-sm font-bold text-plum-800">{t.l}</p>
                  <p className="text-[11px] text-plum-400 mt-0.5">{t.desc}</p>
                </button>
              ))}
            </div>

            <SectionCard>
              {type === 'rating' && (
                <div className="mb-5">
                  <label className="label">How was your experience?</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button type="button" key={n} onClick={() => setRating(n)} onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)}
                        className="transition-transform hover:scale-110">
                        <Star size={36} className={`${(hover || rating) >= n ? 'text-amber-400 fill-amber-400' : 'text-plum-200'} transition`} />
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-plum-400 mt-2">{rating ? ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'][rating] : 'Tap a star to rate'}</p>
                </div>
              )}

              <div className="mb-4">
                <label className="label">Which conversation?</label>
                <select value={conv} onChange={(e) => setConv(e.target.value)} className="input">
                  {conversations.filter((c) => c.userId === 'USR-1042').map((c) => (
                    <option key={c.id} value={c.id}>{c.title} · {new Date(c.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">{type === 'suggestion' ? 'Your suggestion' : 'Your comments'}</label>
                <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={4} className="input resize-none"
                  placeholder={type === 'incorrect' ? 'What was wrong, and what should the answer be?' : type === 'suggestion' ? 'What would make Aria better?' : 'Tell us what worked or what didn’t…'} />
              </div>

              <div className="flex justify-end mt-4">
                <button type="submit" className="btn-primary"><Send size={15} /> Submit feedback</button>
              </div>
            </SectionCard>
          </form>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <SectionCard title="Your feedback impact">
            <div className="space-y-3">
              {[
                { l: 'Feedback submitted', v: '5', icon: MessageSquare, color: 'blush' },
                { l: 'Marked helpful', v: '3', icon: ThumbsUp, color: 'emerald' },
                { l: 'Issues resolved', v: '2', icon: CheckCircle2, color: 'plum' },
              ].map((s) => (
                <div key={s.l} className="flex items-center gap-3">
                  <div className={`grid place-items-center w-9 h-9 rounded-xl bg-${s.color}-50 text-${s.color}-500`}><s.icon size={16} /></div>
                  <span className="text-sm text-plum-500 flex-1">{s.l}</span>
                  <span className="font-bold text-plum-800">{s.v}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Recent feedback">
            <div className="space-y-2.5">
              {[
                { t: 'Password reset help', r: 5, s: 'reviewed' },
                { t: 'Refund for duplicate charge', r: 3, s: 'pending' },
                { t: 'Enterprise pricing', r: 2, s: 'in_review' },
              ].map((f) => (
                <div key={f.t} className="rounded-2xl border border-plum-100 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-semibold text-plum-800 truncate">{f.t}</p>
                    <StatusBadge status={f.s} />
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={11} className={n <= f.r ? 'text-amber-400 fill-amber-400' : 'text-plum-200'} />)}
                  </div>
                </div>
              ))}
            </div>
            <Link to="/app/feedback/my" className="btn-ghost w-full mt-3 text-sm">View all feedback</Link>
          </SectionCard>

          <div className="card p-5 bg-gradient-to-br from-blush-50 to-plum-50 border-blush-100">
            <Sparkles size={20} className="text-blush-500 mb-2" />
            <p className="font-bold text-plum-900 text-sm">Review ticket resolutions</p>
            <p className="text-xs text-plum-500 mt-1 mb-3">Rate how your tickets were handled.</p>
            <Link to="/app/tickets" className="btn-primary w-full text-sm"><Ticket size={15} /> View tickets</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
