import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { FadeIn } from '../../components/ui/FadeIn';

const IMAGES = {
  hero: '/images/hero_living_room_1782662898658.png',
  chair: '/images/signature_lounge_chair_1782662910253.png',
  dining: '/images/collection_dining_1782662921993.png',
  livingDetail: '/images/collection_living_1782662943637.png',
  bedroom: '/images/collection_bedroom_1782662955606.png',
  workspace: '/images/collection_workspace_1782662968170.png'
};

export function Lookbook() {
  const targetRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  const navigate = useNavigate();

  return (
    <div className="bg-brand-ivory">
      {/* 
        The container height dictates how long the user scrolls vertically 
        to complete the horizontal animation. We have 5 sections, so 500vh 
        gives enough scroll room.
      */}
      <section ref={targetRef} className="relative h-[500vh] bg-brand-charcoal text-brand-ivory">
        {/* Sticky container that stays in view while we scroll down */}
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div style={{ x }} className="flex h-full w-[500vw]">
            
            {/* Slide 1: Cover */}
            <div className="w-screen h-full flex items-center justify-center relative p-8">
              <div className="absolute inset-0 z-0 opacity-40">
                <img src={IMAGES.livingDetail} alt="Cover" className="w-full h-full object-cover grayscale" />
              </div>
              <div className="relative z-10 text-center">
                <FadeIn>
                  <p className="text-xs uppercase tracking-[0.4em] text-brand-ivory/50 mb-8">Lumora Studio Lookbook</p>
                  <h1 className="font-display text-5xl md:text-8xl lg:text-9xl font-light leading-[0.9]">
                    Volume I:<br/>
                    <span className="italic text-brand-ivory/70">The Art of Restraint</span>
                  </h1>
                </FadeIn>
              </div>
              {/* Scroll indicator */}
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-pulse">
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
                <div className="w-[1px] h-12 bg-brand-ivory/50"></div>
              </div>
            </div>

            {/* Slide 2: Living */}
            <div className="w-screen h-full flex items-center justify-center relative bg-brand-beige">
              <img src={IMAGES.hero} alt="Living Space" className="absolute inset-0 w-full h-full object-cover opacity-90" />
              <div className="absolute inset-0 bg-brand-charcoal/20 mix-blend-multiply" />
              
              <div className="relative z-10 max-w-4xl px-12 md:pl-32 self-end pb-32">
                <FadeIn delay={0.2}>
                   <h2 className="font-display text-4xl md:text-6xl font-light text-brand-ivory mb-6">Negative Space</h2>
                   <p className="text-brand-ivory/80 text-lg md:text-xl font-light max-w-xl leading-relaxed">
                     True luxury is found not in abundance, but in the precise curation of what remains. 
                     Every line must serve a purpose; every curve must yield to function.
                   </p>
                </FadeIn>
              </div>
            </div>

            {/* Slide 3: Dining (Framed) */}
            <div className="w-screen h-full flex items-center justify-center bg-brand-ivory relative p-8 md:p-24 text-brand-charcoal">
               <div className="w-full max-w-6xl h-full flex flex-col md:flex-row gap-12 items-center">
                 <div className="w-full md:w-1/2 h-2/3 md:h-[80%] relative overflow-hidden group">
                   <img src={IMAGES.dining} alt="Dining Collection" className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-1000" />
                 </div>
                 <div className="w-full md:w-1/2">
                    <p className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">01 — Dining</p>
                    <h2 className="font-display text-4xl md:text-6xl font-light mb-8">The Anchor of the Home</h2>
                    <p className="text-brand-charcoal/60 font-light leading-relaxed mb-12 max-w-md">
                      A solid oak table is more than furniture; it is a canvas for life's most meaningful conversations. 
                      Finished with natural beeswax, it records the history of meals shared and time spent together.
                    </p>
                 </div>
               </div>
            </div>

            {/* Slide 4: Details Split Screen */}
            <div className="w-screen h-full flex items-center justify-center relative text-brand-ivory overflow-hidden">
               <div className="absolute inset-0 flex">
                 <div className="w-1/2 h-full relative">
                   <img src={IMAGES.chair} alt="Leather Detail" className="w-full h-full object-cover" />
                 </div>
                 <div className="w-1/2 h-full relative">
                   <img src={IMAGES.workspace} alt="Wood Detail" className="w-full h-full object-cover grayscale" />
                 </div>
                 <div className="absolute inset-0 bg-brand-charcoal/40" />
               </div>
               
               <div className="relative z-10 text-center max-w-3xl px-8">
                 <h2 className="font-display text-5xl md:text-7xl font-light mb-8">Honest Materials</h2>
                 <p className="text-lg md:text-xl font-light text-brand-ivory/80 leading-relaxed">
                   We let the materials speak. Unlacquered brass that oxidizes. Full-grain leather that softens. 
                   Solid European walnut that deepens in color over decades.
                 </p>
               </div>
            </div>

            {/* Slide 5: Ending CTA */}
            <div className="w-screen h-full flex items-center justify-center relative bg-brand-beige">
               <img src={IMAGES.bedroom} alt="Bedroom" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity" />
               <div className="absolute inset-0 bg-brand-charcoal/80" />
               
               <div className="relative z-10 text-center">
                 <h2 className="font-display text-4xl md:text-6xl font-light mb-12">Curate Your Space</h2>
                 <MagneticButton onClick={() => navigate('/collections')} className="border-brand-ivory text-brand-ivory hover:bg-brand-ivory hover:text-brand-charcoal px-12">
                   View Full Collection
                 </MagneticButton>
               </div>
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}
