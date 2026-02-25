import React from 'react';
import { motion } from 'motion/react';

export default function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-4 bg-gradient-to-t from-shadow-dark to-transparent">
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="w-full bg-shadow-accent text-shadow-dark py-4 rounded-xl font-display font-bold text-lg uppercase tracking-widest shadow-[0_0_30px_rgba(255,184,0,0.3)]"
      >
        Book Free Trial
      </motion.button>
    </div>
  );
}
