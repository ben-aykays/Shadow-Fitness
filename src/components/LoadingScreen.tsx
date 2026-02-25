import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell } from 'lucide-react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-shadow-dark flex flex-col items-center justify-center px-6"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 relative"
          >
            <div className="bg-shadow-accent p-4 rounded-2xl shadow-[0_0_40px_rgba(255,184,0,0.2)]">
              <Dumbbell className="w-12 h-12 text-shadow-dark" />
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute inset-0 bg-shadow-accent rounded-2xl blur-2xl -z-10"
            />
          </motion.div>

          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-black tracking-tighter mb-2">
              SHADOW <span className="text-shadow-accent">FITNESS</span>
            </h2>
            <p className="text-white/30 text-xs uppercase tracking-[0.4em] font-bold">
              Feel The Change
            </p>
          </div>

          <div className="w-full max-w-[240px] h-1 bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="absolute top-0 left-0 h-full bg-shadow-accent shadow-[0_0_15px_rgba(255,184,0,0.5)]"
            />
          </div>
          
          <div className="mt-4 font-mono text-[10px] text-white/20 tracking-widest uppercase">
            System Initializing... {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
