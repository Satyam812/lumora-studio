import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

export function MagneticButton({ children, className, isLoading, disabled, ...props }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.button
      ref={ref}
      onMouseMove={disabled || isLoading ? undefined : handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 100, damping: 20, mass: 0.2 }}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-full border border-brand-charcoal/30 bg-transparent px-10 py-5 text-sm font-medium uppercase tracking-[0.2em] text-brand-charcoal transition-colors hover:bg-brand-charcoal hover:text-brand-ivory cursor-pointer overflow-hidden",
        (disabled || isLoading) && "opacity-50 cursor-not-allowed hover:bg-transparent hover:text-brand-charcoal",
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      <span className={cn("transition-opacity duration-300", isLoading ? "opacity-0" : "opacity-100")}>
        {children}
      </span>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-5 h-5 border-2 border-brand-charcoal/20 border-t-brand-charcoal rounded-full animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
