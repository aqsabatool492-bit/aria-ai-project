import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const icons = { success: CheckCircle2, error: AlertTriangle, info: Info };
const colors = {
  success: 'from-emerald-500 to-teal-500',
  error: 'from-rose-500 to-blush-500',
  info: 'from-plum-500 to-blush-500',
};

export default function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm">
      {toasts.map((t) => {
        const Icon = icons[t.type] || Info;
        return (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60 }}
            className="flex items-start gap-3 rounded-2xl bg-white/95 backdrop-blur-xl shadow-soft border border-plum-100 px-4 py-3"
          >
            <div className={`mt-0.5 rounded-xl bg-gradient-to-br ${colors[t.type] || colors.info} p-1.5 text-white`}>
              <Icon size={16} />
            </div>
            <p className="text-sm font-medium text-plum-800 flex-1">{t.message}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
