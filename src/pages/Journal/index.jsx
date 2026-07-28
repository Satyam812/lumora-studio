import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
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

export function Journal() {
  return (
    <div className="w-full bg-brand-ivory min-h-screen pt-32 pb-32">
      <JournalHero />
      <JournalArticles />
    </div>
  );
}

function JournalHero() {
  return (
    <section className="px-8 max-w-7xl mx-auto mb-24">
      <FadeIn>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">The Journal</p>
      </FadeIn>
      <TextReveal>
        <div className="overflow-hidden">
          <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-charcoal leading-[1.1]">
            Thoughts on Design,
          </h1>
        </div>
        <div className="overflow-hidden">
          <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-charcoal leading-[1.1]">
            Space, and Living.
          </h1>
        </div>
      </TextReveal>
    </section>
  );
}

function JournalArticles() {
  const articles = [
    {
      title: 'Designing Timeless Spaces',
      excerpt: 'How to create interiors that ignore fleeting trends in favor of enduring elegance and structural integrity.',
      date: 'October 12, 2026',
      readTime: '5 Min Read',
      img: IMAGES.hero,
      featured: true
    },
    {
      title: 'The Beauty of Natural Materials',
      excerpt: 'Exploring the tactile differences between American Walnut and European Oak, and why they matter.',
      date: 'September 28, 2026',
      readTime: '4 Min Read',
      img: IMAGES.livingDetail,
      featured: false
    },
    {
      title: 'Furniture That Ages Gracefully',
      excerpt: 'Understanding patina: why high-quality leather and untreated brass look better after twenty years of use.',
      date: 'September 10, 2026',
      readTime: '6 Min Read',
      img: IMAGES.chair,
      featured: false
    },
    {
      title: 'Minimal Living in Urban Environments',
      excerpt: 'A case study on Residence No. 04 in Milan, showcasing the power of negative space.',
      date: 'August 22, 2026',
      readTime: '8 Min Read',
      img: IMAGES.workspace,
      featured: false
    },
    {
      title: 'The Future of Interior Architecture',
      excerpt: 'Blending traditional craftsmanship with modern spatial needs in the modern home.',
      date: 'August 05, 2026',
      readTime: '5 Min Read',
      img: IMAGES.dining,
      featured: false
    }
  ];

  const navigate = useNavigate();

  return (
    <section className="px-8 max-w-7xl mx-auto">
      {/* Featured Article */}
      <FadeIn delay={0.2} className="mb-24 group cursor-pointer border-b border-brand-charcoal/10 pb-16" onClick={() => navigate('/journal')}>
        <div className="aspect-[21/9] overflow-hidden bg-brand-beige mb-8 relative">
          <img src={articles[0].img} alt={articles[0].title} className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105" />
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="md:w-2/3">
            <h2 className="font-display text-4xl md:text-5xl font-light mb-4 group-hover:text-brand-charcoal/70 transition-colors">{articles[0].title}</h2>
            <p className="text-brand-charcoal/60 font-light text-lg max-w-xl">{articles[0].excerpt}</p>
          </div>
          <div className="md:w-1/3 text-left md:text-right">
             <p className="text-xs uppercase tracking-widest text-brand-charcoal/50 mb-2">{articles[0].date}</p>
             <p className="text-xs uppercase tracking-widest text-brand-charcoal/50 mb-6">{articles[0].readTime}</p>
             <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-charcoal border-b border-brand-charcoal pb-1 group-hover:text-brand-charcoal/70 transition-colors">
                Read Article
             </span>
          </div>
        </div>
      </FadeIn>

      {/* Article List */}
      <div className="flex flex-col gap-12">
        {articles.slice(1).map((article, i) => (
          <FadeIn key={article.title} delay={i * 0.1} className="group cursor-pointer border-b border-brand-charcoal/10 pb-12 flex flex-col md:flex-row items-center gap-8 md:gap-16" onClick={() => navigate('/journal')}>
            <div className="w-full md:w-1/3 aspect-[4/3] overflow-hidden bg-brand-beige relative">
              <img src={article.img} alt={article.title} className="w-full h-full object-cover grayscale opacity-80 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105" />
            </div>
            <div className="w-full md:w-2/3 flex flex-col md:flex-row justify-between items-start gap-8">
              <div className="md:w-3/4">
                <h3 className="font-display text-3xl font-light mb-4 group-hover:text-brand-charcoal/70 transition-colors">{article.title}</h3>
                <p className="text-brand-charcoal/60 font-light">{article.excerpt}</p>
              </div>
              <div className="md:w-1/4 md:text-right">
                <p className="text-xs uppercase tracking-widest text-brand-charcoal/50 mb-2">{article.date}</p>
                <p className="text-xs uppercase tracking-widest text-brand-charcoal/50 mb-6">{article.readTime}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
