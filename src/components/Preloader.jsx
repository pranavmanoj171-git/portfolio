import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 280);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 85);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505]"
        >
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00F5FF]/30 bg-[#080D1A]/80 shadow-[0_0_40px_rgba(0,245,255,0.18)]"
            >
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                P<span className="text-[#00F5FF]">M</span>
              </span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-2xl border border-transparent border-t-[#00F5FF]/60 border-r-[#8B5CF6]/40"
              />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#00F5FF] via-[#2563EB] to-[#8B5CF6]"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ ease: 'easeOut', duration: 0.15 }}
                />
              </div>
              <span className="font-mono text-xs tracking-widest text-slate-400">
                INITIALIZING SYSTEM // {Math.min(progress, 100)}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
