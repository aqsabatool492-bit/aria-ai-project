import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, Mail, Phone, MapPin, Globe, ShieldCheck, Bell, KeyRound, Save,
  Camera, CheckCircle2, Smartphone, Laptop, LogOut, Trash2, Clock,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageHeader, SectionCard, Avatar, Badge } from '../../components/ui';

const tabs = [
  { k: 'profile', l: 'Profile', icon: User },
  { k: 'security', l: 'Security', icon: ShieldCheck },
  { k: 'notifications', l: 'Notifications', icon: Bell },
  { k: 'activity', l: 'Activity', icon: Clock },
];

const sessions = [
  { device: 'MacBook Pro · Chrome', location: 'San Francisco, CA', ip: '10.0.4.12', current: true, time: 'Active now' },
  { device: 'iPhone 15 · Safari', location: 'San Francisco, CA', ip: '10.0.4.44', current: false, time: '2 hours ago' },
  { device: 'Windows · Edge', location: 'Austin, TX', ip: '10.0.7.21', current: false, time: '3 days ago' },
];

export default function Profile() {
  const { user, toast } = useApp();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '',
    location: user?.location || '', bio: user?.bio || '', language: 'English (US)', timezone: 'America/Los_Angeles',
  });
  const [notif, setNotif] = useState({ email: true, push: true, weekly: false, product: true });
  const [twoFA, setTwoFA] = useState(true);

  const save = () => toast('Profile updated successfully ✨');

  return (
    <div>
      <PageHeader eyebrow="Account" icon={User} title="Profile & Settings" subtitle="Manage your personal information, security and preferences." />

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-5 text-center mb-4">
            <div className="relative inline-block">
              <Avatar name={user?.name} size="xl" />
              <button className="absolute -bottom-1 -right-1 grid place-items-center w-8 h-8 rounded-xl bg-white shadow-md text-blush-500 hover:bg-blush-50 transition"><Camera size={14} /></button>
            </div>
            <h3 className="font-bold text-plum-900 mt-3">{user?.name}</h3>
            <p className="text-xs text-plum-400">{user?.email}</p>
            <div className="flex justify-center gap-2 mt-3">
              <Badge tone="blush">{user?.plan}</Badge>
              <Badge tone="emerald"><CheckCircle2 size={11} /> Verified</Badge>
            </div>
            <p className="text-[11px] text-plum-400 mt-3">Member since {new Date(user?.joined || '2026-02-14').toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
          </div>
          <div className="card p-2">
            {tabs.map((t) => (
              <button key={t.k} onClick={() => setTab(t.k)}
                className={`w-full flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition ${tab === t.k ? 'bg-gradient-to-r from-blush-500 to-plum-500 text-white shadow-glow' : 'text-plum-600 hover:bg-blush-50'}`}>
                <t.icon size={17} /> {t.l}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {tab === 'profile' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <SectionCard title="Personal information" subtitle="This is how Aria will address you.">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="label">Full name</label><div className="relative"><User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" /><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input pl-10" /></div></div>
                  <div><label className="label">Email</label><div className="relative"><Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" /><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input pl-10" /></div></div>
                  <div><label className="label">Phone</label><div className="relative"><Phone size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" /><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input pl-10" /></div></div>
                  <div><label className="label">Location</label><div className="relative"><MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" /><input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input pl-10" /></div></div>
                  <div className="sm:col-span-2"><label className="label">Bio</label><textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className="input resize-none" /></div>
                  <div><label className="label">Language</label><select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })} className="input"><option>English (US)</option><option>English (UK)</option><option>Spanish</option><option>French</option></select></div>
                  <div><label className="label">Timezone</label><select value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })} className="input"><option>America/Los_Angeles</option><option>America/New_York</option><option>Europe/London</option><option>Asia/Tokyo</option></select></div>
                </div>
                <div className="flex justify-end gap-2 mt-5">
                  <button className="btn-ghost">Cancel</button>
                  <button onClick={save} className="btn-primary"><Save size={15} /> Save changes</button>
                </div>
              </SectionCard>
            </motion.div>
          )}

          {tab === 'security' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <SectionCard title="Password" subtitle="Use a strong, unique password.">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><label className="label">Current password</label><input type="password" placeholder="••••••••" className="input" /></div>
                  <div><label className="label">New password</label><input type="password" placeholder="••••••••" className="input" /></div>
                </div>
                <button onClick={() => toast('Password updated 🔐')} className="btn-primary mt-4"><KeyRound size={15} /> Update password</button>
              </SectionCard>

              <SectionCard title="Two-factor authentication" subtitle="Add an extra layer of security.">
                <div className="flex items-center justify-between rounded-2xl bg-plum-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="grid place-items-center w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500"><ShieldCheck size={18} /></div>
                    <div><p className="text-sm font-semibold text-plum-800">Authenticator app</p><p className="text-xs text-plum-400">{twoFA ? 'Enabled · TOTP' : 'Not enabled'}</p></div>
                  </div>
                  <button onClick={() => { setTwoFA(!twoFA); toast(twoFA ? '2FA disabled' : '2FA enabled 🛡️'); }}
                    className={`relative w-12 h-6 rounded-full transition ${twoFA ? 'bg-emerald-500' : 'bg-plum-200'}`}>
                    <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition ${twoFA ? 'left-6' : 'left-0.5'}`} />
                  </button>
                </div>
              </SectionCard>

              <SectionCard title="Active sessions" subtitle="Devices currently signed in to your account.">
                <div className="space-y-2.5">
                  {sessions.map((s) => (
                    <div key={s.device} className="flex items-center gap-3 rounded-2xl border border-plum-100 p-3">
                      <div className="grid place-items-center w-9 h-9 rounded-xl bg-plum-50 text-plum-500">{s.device.includes('iPhone') ? <Smartphone size={16} /> : <Laptop size={16} />}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-plum-800 truncate">{s.device}</p>
                        <p className="text-[11px] text-plum-400">{s.location} · {s.ip} · {s.time}</p>
                      </div>
                      {s.current ? <Badge tone="emerald">This device</Badge> : <button onClick={() => toast('Session revoked')} className="text-xs font-semibold text-rose-500 hover:text-rose-600">Revoke</button>}
                    </div>
                  ))}
                </div>
              </SectionCard>

              <SectionCard title="Danger zone" subtitle="These actions are permanent.">
                <div className="flex items-center justify-between rounded-2xl border border-rose-100 bg-rose-50/50 p-4">
                  <div><p className="text-sm font-semibold text-rose-700">Delete account</p><p className="text-xs text-rose-400">Permanently remove your account and all data.</p></div>
                  <button onClick={() => toast('Account deletion requires email confirmation', 'info')} className="btn bg-rose-500 text-white hover:bg-rose-600"><Trash2 size={15} /> Delete</button>
                </div>
              </SectionCard>
            </motion.div>
          )}

          {tab === 'notifications' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <SectionCard title="Notification preferences" subtitle="Choose how Aria keeps you in the loop.">
                <div className="space-y-2">
                  {[
                    { k: 'email', t: 'Email notifications', d: 'Ticket updates, resolutions and receipts.' },
                    { k: 'push', t: 'Push notifications', d: 'Real-time chat replies and escalations.' },
                    { k: 'weekly', t: 'Weekly digest', d: 'A summary of your conversations every Monday.' },
                    { k: 'product', t: 'Product updates', d: 'New features and improvements from Aria.' },
                  ].map((n) => (
                    <div key={n.k} className="flex items-center justify-between rounded-2xl border border-plum-100 p-4">
                      <div><p className="text-sm font-semibold text-plum-800">{n.t}</p><p className="text-xs text-plum-400">{n.d}</p></div>
                      <button onClick={() => setNotif({ ...notif, [n.k]: !notif[n.k] })}
                        className={`relative w-12 h-6 rounded-full transition ${notif[n.k] ? 'bg-blush-500' : 'bg-plum-200'}`}>
                        <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition ${notif[n.k] ? 'left-6' : 'left-0.5'}`} />
                      </button>
                    </div>
                  ))}
                </div>
                <button onClick={() => toast('Notification preferences saved')} className="btn-primary mt-4"><Save size={15} /> Save preferences</button>
              </SectionCard>
            </motion.div>
          )}

          {tab === 'activity' && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
              <SectionCard title="Account activity" subtitle="Recent actions on your account.">
                <div className="relative pl-6">
                  <div className="absolute left-2 top-2 bottom-2 w-px bg-plum-100" />
                  {[
                    { t: 'Signed in from Chrome on MacBook Pro', time: 'Today, 9:20 AM', icon: Laptop, color: 'emerald' },
                    { t: 'Rated conversation “Password reset help” 5 stars', time: 'Dec 6, 6:10 PM', icon: CheckCircle2, color: 'amber' },
                    { t: 'Enabled two-factor authentication', time: 'Dec 5, 2:30 PM', icon: ShieldCheck, color: 'sky' },
                    { t: 'Updated profile bio', time: 'Dec 3, 11:00 AM', icon: User, color: 'blush' },
                    { t: 'Created account', time: 'Feb 14, 2026', icon: CheckCircle2, color: 'plum' },
                  ].map((a, i) => (
                    <div key={i} className="relative mb-5 last:mb-0">
                      <div className={`absolute -left-[18px] grid place-items-center w-6 h-6 rounded-full bg-${a.color}-50 text-${a.color}-500 ring-4 ring-white`}><a.icon size={12} /></div>
                      <p className="text-sm font-medium text-plum-700">{a.t}</p>
                      <p className="text-[11px] text-plum-400">{a.time}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
