import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, BookOpen, Bot, Headphones, BarChart3,
  Menu, X, LogOut, Bell, Search, ShieldCheck, ChevronDown, Sparkles, ArrowLeftRight,
  HelpCircle, FileEdit, Tag, Brain, MessageSquare, Star, ScrollText,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Toasts from './Toasts';
import { Avatar } from './ui';

const groups = [
  {
    label: 'Overview',
    items: [{ to: '/admin', label: 'Command Center', icon: LayoutDashboard, end: true }],
  },
  {
    label: 'Governance',
    items: [
      { to: '/admin/users', label: 'Users', icon: Users, end: true },
      { to: '/admin/users/roles', label: 'Roles & Permissions', icon: ShieldCheck },
    ],
  },
  {
    label: 'Knowledge',
    items: [
      { to: '/admin/content', label: 'Categories', icon: BookOpen, end: true },
      { to: '/admin/content/faqs', label: 'FAQ Library', icon: HelpCircle },
      { to: '/admin/content/editor', label: 'Content Editor', icon: FileEdit },
    ],
  },
  {
    label: 'Dialogflow Agent',
    items: [
      { to: '/admin/agent', label: 'Intents', icon: Bot, end: true },
      { to: '/admin/agent/entities', label: 'Entities', icon: Tag },
      { to: '/admin/agent/training', label: 'Training & Fallback', icon: Brain },
    ],
  },
  {
    label: 'Operations',
    items: [
      { to: '/admin/tickets', label: 'Ticket Queue', icon: Headphones, end: true },
      { to: '/admin/conversations', label: 'Conversation Monitor', icon: MessageSquare },
    ],
  },
  {
    label: 'Quality & Audit',
    items: [
      { to: '/admin/reports', label: 'Reports', icon: BarChart3, end: true },
      { to: '/admin/reports/feedback', label: 'Feedback Analysis', icon: Star },
      { to: '/admin/reports/audit', label: 'Audit Logs', icon: ScrollText },
    ],
  },
];

export default function AdminLayout() {
  const { user, logout } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const SidebarContent = () => (
    <>
      <Link to="/admin" className="flex items-center gap-2.5 px-2 mb-7">
        <div className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-plum-700 to-plum-900 text-white shadow-lg">
          <ShieldCheck size={20} />
        </div>
        <div>
          <p className="font-extrabold text-plum-900 leading-none text-lg">Aria</p>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-plum-400">Admin Console</p>
        </div>
      </Link>

      <nav className="flex-1 space-y-5 overflow-y-auto no-scrollbar">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-plum-300">{g.label}</p>
            <div className="space-y-1">
              {g.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <button onClick={() => navigate('/app/dashboard')} className="mt-4 flex items-center gap-2 rounded-2xl bg-blush-50 px-3 py-2.5 text-xs font-semibold text-blush-700 hover:bg-blush-100 transition">
        <ArrowLeftRight size={14} /> Switch to user portal
      </button>

      <div className="mt-3 flex items-center gap-3 rounded-2xl p-2 hover:bg-plum-50 transition cursor-pointer">
        <Avatar name={user?.name} size="sm" color="plum" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-plum-800 truncate">{user?.name}</p>
          <p className="text-[11px] text-plum-400 truncate">{user?.title || 'Administrator'}</p>
        </div>
        <ChevronDown size={15} className="text-plum-300" />
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#faf8fc]">
      <Toasts />
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-plum-50 via-white to-blush-50" />
      <div className="fixed inset-0 -z-10 grid-overlay opacity-40" />

      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col p-4 bg-white border-r border-plum-100 z-30">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-plum-900/40 backdrop-blur-sm z-40 lg:hidden" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', damping: 26 }}
              className="fixed inset-y-0 left-0 w-72 flex flex-col p-4 bg-white z-50 lg:hidden shadow-2xl">
              <button onClick={() => setOpen(false)} className="absolute top-4 right-4 p-2 rounded-xl hover:bg-plum-50"><X size={18} /></button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-plum-100">
          <div className="flex items-center gap-3 px-4 sm:px-6 h-16">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-plum-50"><Menu size={20} /></button>
            <div className="hidden sm:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative w-full">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                <input placeholder="Search users, intents, tickets…" className="input pl-10 py-2.5 bg-plum-50/50 border-plum-100" />
              </div>
            </div>
            <div className="flex-1 sm:hidden" />
            <div className="flex items-center gap-2">
              <span className="hidden md:flex items-center gap-1.5 chip bg-emerald-50 text-emerald-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Agent online
              </span>
              <button className="relative p-2.5 rounded-xl hover:bg-plum-50 transition">
                <Bell size={18} className="text-plum-500" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blush-500 ring-2 ring-white" />
              </button>
              <button onClick={() => { logout(); navigate('/login'); }} className="p-2.5 rounded-xl hover:bg-rose-50 text-plum-400 hover:text-rose-500 transition" title="Log out">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        <main className="px-4 sm:px-6 py-6 max-w-[1400px] mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
