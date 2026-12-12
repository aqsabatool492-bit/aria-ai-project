import React from 'react';
import { motion } from 'framer-motion';

// Animated mesh + floating shapes background
export default function AnimatedBackground({ variant = 'light' }) {
  const shapes = [
    { size: 320, top: '-6%', left: '-4%', color: 'from-blush-300/50 to-blush-200/20', delay: 0 },
    { size: 260, top: '60%', left: '78%', color: 'from-plum-300/40 to-plum-200/10', delay: 2 },
    { size: 200, top: '20%', left: '70%', color: 'from-blush-200/40 to-plum-200/10', delay: 4 },
    { size: 180, top: '75%', left: '8%', color: 'from-plum-200/40 to-blush-200/10', delay: 1 },
  ];
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden mesh-bg animate-gradientShift">
      <div className="absolute inset-0 grid-overlay opacity-60" />
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full bg-gradient-to-br ${s.color} blur-3xl`}
          style={{ width: s.size, height: s.size, top: s.top, left: s.left }}
          animate={{ y: [0, -30, 0], x: [0, 20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 14 + i * 3, repeat: Infinity, ease: 'easeInOut', delay: s.delay }}
        />
      ))}
      {/* floating sparkles */}
      {[...Array(14)].map((_, i) => (
        <motion.div
          key={`sp-${i}`}
          className="absolute rounded-full bg-white/70"
          style={{
            width: 4 + (i % 3) * 3, height: 4 + (i % 3) * 3,
            top: `${(i * 37) % 95}%`, left: `${(i * 53) % 95}%`,
            boxShadow: '0 0 12px rgba(247,84,140,0.5)',
          }}
          animate={{ y: [0, -18, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 5 + (i % 5), repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}
