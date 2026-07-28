import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from '../../components/ui/FadeIn';
import { TextReveal } from '../../components/ui/TextReveal';
import { cn } from '../../utils/cn';

const IMAGES = {
  hero: '/images/hero_living_room_1782662898658.png',
  chair: '/images/signature_lounge_chair_1782662910253.png',
  dining: '/images/collection_dining_1782662921993.png',
  livingDetail: '/images/collection_living_1782662943637.png',
  bedroom: '/images/collection_bedroom_1782662955606.png',
  workspace: '/images/collection_workspace_1782662968170.png'
};

export function Craftsmanship() {
  return (
    <div className="w-full bg-brand-ivory overflow-hidden">
      <CraftsmanshipHero />
      <ProcessTimeline />
      <MaterialLibrary />
      <WorkshopGallery />
      <Sustainability />
    </div>
  );
}

function CraftsmanshipHero() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={container} className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[120%]">
        <img src={IMAGES.hero} alt="Craftsmanship Hero" className="h-full w-full object-cover object-center grayscale brightness-75 opacity-90" />
        <div className="absolute inset-0 bg-brand-charcoal/20 mix-blend-multiply" />
      </motion.div>
      <div className="relative z-10 w-full max-w-5xl px-8 text-center pt-32">
        <TextReveal>
          <div className="overflow-hidden mb-6">
            <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-ivory leading-[1.1]">
              Designed Slowly.
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-ivory leading-[1.1]">
              Crafted Forever.
            </h1>
          </div>
        </TextReveal>
        <FadeIn delay={1.2} className="mx-auto mt-12 max-w-xl">
          <p className="text-brand-ivory/80 text-lg md:text-xl font-light leading-relaxed">
            True luxury cannot be rushed. It requires patience, an obsessive attention to detail, and a deep reverence for natural materials.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function ProcessTimeline() {
  const steps = [
    { num: '01', title: 'Sketching', desc: 'Every piece begins as a series of hand-drawn iterations, exploring proportion and negative space.' },
    { num: '02', title: 'Material Selection', desc: 'We source FSC-certified timber and premium hides, inspecting each for unique character.' },
    { num: '03', title: 'Wood Preparation', desc: 'Lumber is milled and air-dried slowly to ensure structural stability for generations.' },
    { num: '04', title: 'Hand Assembly', desc: 'Master artisans utilize traditional joinery—dovetails and mortise-and-tenon—eschewing nails.' },
    { num: '05', title: 'Finishing', desc: 'Surfaces are hand-sanded and treated with organic linseed oil and beeswax.' },
    { num: '06', title: 'Quality Inspection', desc: 'A rigorous 40-point inspection ensures the piece meets our uncompromising standards.' },
  ];

  return (
    <section className="py-40 px-8 bg-brand-beige">
      <div className="max-w-4xl mx-auto">
        <FadeIn className="mb-24 text-center">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">The Process</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light">From Forest to Living Room</h3>
        </FadeIn>
        
        <div className="relative border-l border-brand-charcoal/20 ml-4 md:ml-0 md:border-none">
          <div className="flex flex-col gap-16 md:gap-32">
            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={0.1} y={30} className="flex flex-col md:flex-row gap-6 md:gap-16 items-start md:items-center pl-8 md:pl-0 group">
                <span className="font-display text-5xl md:text-7xl font-light text-brand-charcoal/10 group-hover:text-brand-charcoal/30 transition-colors duration-700 w-24">
                  {step.num}
                </span>
                <div className="flex-1 md:border-t border-brand-charcoal/10 md:pt-12 flex flex-col md:flex-row justify-between gap-4 w-full">
                  <h4 className="font-display text-3xl font-light md:w-1/3 text-brand-charcoal group-hover:translate-x-2 transition-transform duration-500">{step.title}</h4>
                  <p className="text-brand-charcoal/60 font-light md:w-2/3 leading-relaxed text-lg">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MaterialLibrary() {
  const materials = [
    { name: 'Solid Oak', origin: 'European Forests', desc: 'Dense, durable, and characterized by a beautiful open grain.', img: IMAGES.bedroom },
    { name: 'American Walnut', origin: 'North America', desc: 'Prized for its rich, dark color and tight, straight grain patterns.', img: IMAGES.workspace },
    { name: 'Travertine', origin: 'Tivoli, Italy', desc: 'A terrestrial limestone valued for its textured, porous surface.', img: IMAGES.hero },
    { name: 'Natural Linen', origin: 'Belgium', desc: 'Woven from flax, offering unmatched breathability and strength.', img: IMAGES.livingDetail },
    { name: 'Leather', origin: 'Scandinavia', desc: 'Full-grain aniline hides that patina gracefully over decades.', img: IMAGES.chair },
    { name: 'Brushed Brass', origin: 'Custom Foundry', desc: 'Unlacquered solid brass that oxidizes naturally with time.', img: IMAGES.dining },
  ];

  return (
    <section className="py-32 px-8 bg-brand-charcoal text-brand-ivory">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-24">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-6">Material Library</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light mb-6">Elements of Nature</h3>
          <p className="text-brand-ivory/60 font-light max-w-2xl mx-auto">
            We work strictly with authentic, natural materials. There are no veneers, no synthetic finishes, and no compromises.
          </p>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {materials.map((mat, i) => (
            <FadeIn key={mat.name} delay={i * 0.1} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden bg-brand-charcoal mb-8 relative border border-brand-ivory/10">
                <img 
                  src={mat.img} 
                  alt={mat.name} 
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105" 
                />
              </div>
              <h4 className="font-display text-2xl font-light mb-2">{mat.name}</h4>
              <p className="text-xs uppercase tracking-[0.2em] text-brand-ivory/40 mb-4">{mat.origin}</p>
              <p className="text-sm text-brand-ivory/60 leading-relaxed font-light">{mat.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkshopGallery() {
  return (
    <section className="py-40 px-8 bg-brand-ivory">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="mb-24">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">The Workshop</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light">Where Form Meets Function</h3>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
          <FadeIn className="md:col-span-8 aspect-[16/9] overflow-hidden bg-brand-beige">
            <img src={IMAGES.workspace} alt="Workshop" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0" />
          </FadeIn>
          <FadeIn className="md:col-span-4 aspect-[3/4] overflow-hidden bg-brand-beige md:mt-32">
            <img src={IMAGES.chair} alt="Tools" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0" />
          </FadeIn>
          <FadeIn className="md:col-span-5 aspect-square overflow-hidden bg-brand-beige">
            <img src={IMAGES.livingDetail} alt="Wood" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0" />
          </FadeIn>
          <FadeIn className="md:col-span-7 aspect-[16/9] overflow-hidden bg-brand-beige md:mt-24">
            <img src={IMAGES.dining} alt="Assembly" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 grayscale hover:grayscale-0" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Sustainability() {
  return (
    <section className="py-40 px-8 bg-brand-beige text-center flex flex-col items-center">
      <FadeIn className="max-w-3xl">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-8">Sustainability</h2>
        <TextReveal>
          <div className="overflow-hidden mb-8">
            <h3 className="reveal-line font-display text-3xl md:text-5xl font-light leading-tight">
              True sustainability means creating objects that never need to be thrown away.
            </h3>
          </div>
        </TextReveal>
        <FadeIn delay={0.3} className="space-y-6 text-brand-charcoal/70 font-light leading-relaxed text-lg">
          <p>
            We take our environmental responsibility seriously. 100% of our timber is FSC-certified. Our workshops operate on renewable energy. We utilize zero-waste cutting techniques, repurposing offcuts into smaller objects.
          </p>
          <p>
            But our greatest contribution to sustainability is longevity. We build furniture meant to be passed down as heirlooms, rejecting the cycle of disposable consumption.
          </p>
        </FadeIn>
      </FadeIn>
    </section>
  );
}
