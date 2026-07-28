import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Hammer, ShieldCheck, Lightbulb, Leaf, Clock } from 'lucide-react';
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

export function About() {
  return (
    <div className="w-full bg-brand-ivory overflow-hidden">
      <AboutHero />
      <OurPhilosophy />
      <OurValues />
      <Achievements />
    </div>
  );
}

function AboutHero() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={container} className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[120%]">
        <img src={IMAGES.hero} alt="About Us" className="h-full w-full object-cover object-center opacity-80" />
        <div className="absolute inset-0 bg-brand-charcoal/30 mix-blend-multiply" />
      </motion.div>
      <div className="relative z-10 w-full max-w-5xl px-8 text-center pt-24">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-ivory/70 mb-6">Since 2012</p>
        </FadeIn>
        <TextReveal>
          <div className="overflow-hidden mb-6">
            <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-ivory leading-[1.1]">
              Our Story
            </h1>
          </div>
        </TextReveal>
      </div>
    </section>
  );
}

function OurPhilosophy() {
  return (
    <section className="py-40 px-8 bg-brand-ivory flex flex-col items-center text-center">
      <FadeIn className="max-w-4xl">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-12">The Philosophy</h2>
        <TextReveal>
          <div className="overflow-hidden mb-4">
            <h3 className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">
              We started Lumora Studio to bridge the gap
            </h3>
          </div>
          <div className="overflow-hidden mb-4">
             <h3 className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">
              between traditional human craftsmanship
            </h3>
          </div>
          <div className="overflow-hidden">
             <h3 className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">
              and modern architectural living.
            </h3>
          </div>
        </TextReveal>
        <FadeIn delay={0.6} className="mt-16 space-y-6 text-brand-charcoal/60 font-light leading-relaxed max-w-2xl mx-auto">
          <p>
            Based in Copenhagen, our studio was founded on a simple premise: furniture should not be disposable. It should be a quiet companion to our daily lives, aging gracefully alongside us.
          </p>
          <p>
            We reject the idea of seasonal collections. Instead, we carefully design and refine a core family of products, focusing entirely on honest materials, perfect proportions, and uncompromising construction.
          </p>
        </FadeIn>
      </FadeIn>
    </section>
  );
}

function OurValues() {
  const values = [
    { icon: <Hammer className="w-6 h-6 stroke-1" />, title: 'Craftsmanship', desc: 'Every joint is cut, glued, and sanded by human hands in our European workshops.' },
    { icon: <ShieldCheck className="w-6 h-6 stroke-1" />, title: 'Integrity', desc: 'No veneers. No synthetic finishes. We use solid wood, natural stone, and full-grain leather.' },
    { icon: <Lightbulb className="w-6 h-6 stroke-1" />, title: 'Innovation', desc: 'Respecting traditional cabinetmaking while utilizing modern technology for precision.' },
    { icon: <Leaf className="w-6 h-6 stroke-1" />, title: 'Sustainability', desc: '100% FSC-certified timber and a commitment to zero-waste production methods.' },
    { icon: <Clock className="w-6 h-6 stroke-1" />, title: 'Longevity', desc: 'Designing objects that transcend trends, intended to become family heirlooms.' },
  ];

  return (
    <section className="py-32 px-8 bg-brand-beige">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="text-center mb-24">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Our Values</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light">What Drives Us</h3>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16 justify-center">
          {values.map((val, i) => (
            <FadeIn key={val.title} delay={i * 0.1} className="flex flex-col items-center text-center p-8 bg-brand-ivory border border-brand-charcoal/5 hover:border-brand-charcoal/20 transition-colors">
              <div className="mb-8 text-brand-charcoal/60 p-4 rounded-full border border-brand-charcoal/10">
                {val.icon}
              </div>
              <h4 className="font-display text-2xl font-light mb-4">{val.title}</h4>
              <p className="text-brand-charcoal/60 font-light leading-relaxed">{val.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedCounter({ end, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTime;
      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / (duration * 1000);
        
        if (progress < 1) {
          setCount(Math.floor(end * progress));
          requestAnimationFrame(animateCount);
        } else {
          setCount(end);
        }
      };
      requestAnimationFrame(animateCount);
    }
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function Achievements() {
  const stats = [
    { num: 450, suffix: '+', label: 'Projects Completed' },
    { num: 14, suffix: '', label: 'Years of Experience' },
    { num: 28, suffix: '', label: 'Countries Served' },
    { num: 12, suffix: '', label: 'Design Awards' },
  ];

  return (
    <section className="py-40 px-8 bg-brand-charcoal text-brand-ivory">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 text-center">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1} className="flex flex-col items-center">
              <h4 className="font-display text-5xl md:text-7xl font-light mb-4 text-brand-ivory">
                <AnimatedCounter end={stat.num} suffix={stat.suffix} />
              </h4>
              <p className="text-xs uppercase tracking-widest text-brand-ivory/50">{stat.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
