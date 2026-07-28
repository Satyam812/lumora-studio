import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Lightbox({ images, currentIndex, isOpen, onClose, onNext, onPrev }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-brand-charcoal/95 backdrop-blur-md flex items-center justify-center select-none"
        >
          <button 
            onClick={onClose}
            className="absolute top-8 right-8 text-brand-ivory/70 hover:text-brand-ivory text-sm uppercase tracking-widest p-4 z-10"
          >
            Close ✕
          </button>
          
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-10">
            <button onClick={onPrev} aria-label="Previous image" className="pointer-events-auto p-4 text-brand-ivory/50 hover:text-brand-ivory transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" />
              </svg>
            </button>
            <button onClick={onNext} aria-label="Next image" className="pointer-events-auto p-4 text-brand-ivory/50 hover:text-brand-ivory transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" />
              </svg>
            </button>
          </div>

          <motion.div 
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-5xl max-h-[80vh] px-16 relative"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={1}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = offset.x;
              if (swipe < -50) {
                onNext();
              } else if (swipe > 50) {
                onPrev();
              }
            }}
          >
            <img 
              src={images[currentIndex]} 
              alt="Gallery View" 
              className="w-full h-full object-contain pointer-events-none" 
            />
          </motion.div>
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-brand-ivory/50 text-xs tracking-widest font-mono">
            {currentIndex + 1} / {images.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
