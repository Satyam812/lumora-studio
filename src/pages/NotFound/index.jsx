import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FadeIn } from '../../components/ui/FadeIn';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { TextReveal } from '../../components/ui/TextReveal';

export function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-brand-ivory min-h-screen flex items-center justify-center pt-24 pb-32">
      <section className="px-8 max-w-7xl mx-auto text-center flex flex-col items-center">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Error 404</p>
        </FadeIn>
        <TextReveal>
          <div className="overflow-hidden">
            <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-charcoal leading-[1.1]">
              Page Not Found.
            </h1>
          </div>
        </TextReveal>
        <FadeIn delay={0.3} className="mt-8 max-w-lg">
          <p className="text-brand-charcoal/60 font-light leading-relaxed mb-12">
            The page you are looking for does not exist or has been moved. Return to the collection to continue exploring Lumora Studio.
          </p>
          <MagneticButton onClick={() => navigate('/')} className="border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-ivory">
            Return Home
          </MagneticButton>
        </FadeIn>
      </section>
    </div>
  );
}
