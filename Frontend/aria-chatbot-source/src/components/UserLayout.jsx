import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, MessageCircleHeart, Compass, Ticket, History, Star,
  Menu, X, LogOut, Bell, Search, Sparkles, ChevronRight, Settings, User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import AnimatedBackground from './AnimatedBackground';
import Toasts from './Toasts';
import { Avatar } from './ui';

const nav = [
  { to: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/app/chat', label: 'AI Assistant', icon: MessageCircleHeart },
  { to: '/app/services', label: 'Services', icon: Compass },
  { to: '/app/tickets', label: 'My Tickets', icon: Ticket },
  { to: '/app/history', label: 'History', icon: History },
  { to: '/app/feedback', label: 'Feedback', icon: Star },
];

export default function UserLayout() {
  const { user, logout } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const SidebarContent = () => (
    <>
      <Link to="/app/dashboard" className="flex items-center gap-2.5 px-2 mb-8">
        <div className="relative">
          <div className="grid place-items-center w-10 h-10 rounded-2xl bg-gradient-to-br from-blush-500 to-plum-500 text-white shadow-glow">
            <Sparkles size={20} />
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
        </div>
        <div>
          <p className="font-extrabold text-plum-900 leading-none text-lg">Aria</p>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-blush-400">AI Assistant</p>
        </div>
      </Link>

      <nav className="flex-1 space-y-1.5">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
            <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100" />
          </NavLink>
        ))}
      </nav>

      <div className="mt-6 rounded-3xl bg-gradient-to-br from-plum-900 to-plum-800 p-4 text-white relative overflow-hidden">
        <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full bg-blush-500/30 blur-xl" />
        <Sparkles size={18} className="text-blush-300 mb-2" />
        <p className="text-sm font-bold">Upgrade to Premium</p>
        <p className="text-[11px] text-plum-200 mt-1 leading-relaxed">Unlock priority human support and unlimited history.</p>
        <button onClick={() => navigate('/app/profile')} className="mt-3 w-full rounded-xl bg-white/15 hover:bg-white/25 py-2 text-xs font-semibold transition">
          View plans
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl p-2 hover:bg-blush-50 transition cursor-pointer" onClick={() => navigate('/app/profile')}>
        <Avatar name={user?.name} size="sm" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-plum-800 truncate">{user?.name}</p>
          <p className="text-[11px] text-plum-400 truncate">{user?.email}</p>
        </div>
        <Settings size={15} className="text-plum-300" />
      </div>
    </>
  );

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Toasts />

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col p-4 glass border-r border-white/60 z-30">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-plum-900/40 backdrop-blur-sm z-40 lg:hidden" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: -300 }} animate={{ x: 0 }} exit={{ x: -300 }} transition={{ type: 'spring', damping: 26 }}
              className="fixed inset-y-0 left-0 w-72 flex flex-col p-4 bg-white z-50 lg:hidden shadow-2xl">
              <button onClick={() => setOpen(false)} className="absolute top-4 right-4 p-2 rounded-xl hover:bg-blush-50"><X size={18} /></button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 glass border-b border-white/60">
          <div className="flex items-center gap-3 px-4 sm:px-6 h-16">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-blush-50"><Menu size={20} /></button>
            <div className="hidden sm:flex items-center gap-2 flex-1 max-w-md">
              <div className="relative w-full">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-plum-300" />
                <input placeholder="Search services, tickets, chats…" className="input pl-10 py-2.5 bg-white/70" />
              </div>
            </div>
            <div className="flex-1 sm:hidden" />
            <div className="flex items-center gap-2">
              <button className="relative p-2.5 rounded-xl hover:bg-blush-50 transition">
                <Bell size={18} className="text-plum-500" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blush-500 ring-2 ring-white" />
              </button>
              <button onClick={() => navigate('/app/chat')} className="btn-primary hidden sm:inline-flex">
                <MessageCircleHeart size={16} /> New chat
              </button>
              <button onClick={() => { logout(); navigate('/login'); }} className="p-2.5 rounded-xl hover:bg-rose-50 text-plum-400 hover:text-rose-500 transition" title="Log out">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </header>

        <main className="px-4 sm:px-6 py-6 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
