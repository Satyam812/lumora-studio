import React from 'react';
import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-ivory">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="flex flex-col items-center justify-center gap-6"
      >
        <motion.div
          animate={{ 
            rotate: 360,
          }}
          transition={{
            duration: 1.5,
            ease: "linear",
            repeat: Infinity,
          }}
          className="w-12 h-12 border-[1px] border-brand-charcoal/20 border-t-brand-charcoal rounded-full"
        />
        <div className="font-display text-sm tracking-[0.2em] uppercase text-brand-charcoal">
          Loading
        </div>
      </motion.div>
    </div>
  );
}
