import React, { useRef, useState, useMemo, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FadeIn } from '../../components/ui/FadeIn';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { TextReveal } from '../../components/ui/TextReveal';
import { cn } from '../../utils/cn';
import { products as allProducts } from '../../data/products';

const IMAGES = {
  hero: '/images/hero_living_room_1782662898658.png',
  chair: '/images/signature_lounge_chair_1782662910253.png',
  dining: '/images/collection_dining_1782662921993.png',
  livingDetail: '/images/collection_living_1782662943637.png',
  bedroom: '/images/collection_bedroom_1782662955606.png',
  workspace: '/images/collection_workspace_1782662968170.png'
};

export function Collections() {
  return (
    <div className="w-full bg-brand-ivory overflow-hidden">
      <CollectionsHeroSection />
      <CollectionCategoriesSection />
      <SignatureCollectionSection />
      <ProductGridSection />
      <EditorialStorySection />
      <MaterialPaletteSection />
      <ClientSpacesSection />
      <CallToActionSection />
    </div>
  );
}

function CollectionsHeroSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={container} className="relative h-[80vh] w-full flex items-center justify-center pt-24">
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[120%]">
        <img src={IMAGES.hero} alt="Collections Hero" className="h-full w-full object-cover object-center opacity-80" />
        <div className="absolute inset-0 bg-brand-charcoal/30 mix-blend-multiply" />
      </motion.div>
      <div className="relative z-10 w-full max-w-7xl px-8 text-center">
        <TextReveal>
          <div className="overflow-hidden mb-4">
            <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-ivory leading-tight">Our Collections</h1>
          </div>
        </TextReveal>
        <FadeIn delay={1.2} className="mx-auto max-w-2xl">
          <p className="text-brand-ivory/80 text-lg md:text-xl font-light leading-relaxed">
            Discover our curated series of furniture. Each collection is a study in proportion, material, and purpose—designed to integrate seamlessly into modern life.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

function CollectionCategoriesSection() {
  const navigate = useNavigate();

  const categories = [
    { name: 'Living Collection', desc: 'Sofas, lounge chairs, and coffee tables designed for connection.', image: IMAGES.livingDetail },
    { name: 'Dining Collection', desc: 'Solid wood tables and sculptural seating for the heart of the home.', image: IMAGES.dining },
    { name: 'Bedroom Collection', desc: 'Calm, grounding pieces crafted for rest and rejuvenation.', image: IMAGES.bedroom },
    { name: 'Workspace Collection', desc: 'Minimalist desks and shelving that inspire focus.', image: IMAGES.workspace },
    { name: 'Outdoor Collection', desc: 'Weather-resistant materials treated with natural finishes.', image: IMAGES.hero },
    { name: 'Limited Edition', desc: 'Unique, numbered pieces exploring rare materials and avant-garde forms.', image: IMAGES.chair },
  ];

  return (
    <section className="py-32 px-8 bg-brand-ivory">
      <FadeIn className="text-center mb-24">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Explore By Space</h2>
        <h3 className="font-display text-4xl font-light">The Collections</h3>
      </FadeIn>
      <div className="max-w-7xl mx-auto flex flex-col gap-32">
        {categories.map((cat, i) => (
          <FadeIn key={cat.name} delay={0.1} className={cn("flex flex-col gap-12 items-center", i % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row')}>
            <div className="w-full md:w-3/5 group cursor-pointer overflow-hidden aspect-[16/10] bg-brand-beige relative" onClick={() => navigate(`/collections?category=${cat.name.split(' ')[0]}`)}>
              <img loading="lazy" src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="w-full md:w-2/5 md:px-12 text-center md:text-left">
              <h4 className="font-display text-3xl md:text-5xl font-light mb-6">{cat.name}</h4>
              <p className="text-brand-charcoal/60 font-light leading-relaxed mb-10">{cat.desc}</p>
              <button onClick={() => {
                navigate(`/collections?category=${cat.name.split(' ')[0]}`);
                const archive = document.getElementById('archive');
                if (archive) archive.scrollIntoView({ behavior: 'smooth' });
              }} className="text-xs font-medium uppercase tracking-[0.2em] text-brand-charcoal border-b border-brand-charcoal pb-1 hover:text-brand-charcoal/70 transition-colors cursor-pointer">
                Explore Collection
              </button>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function SignatureCollectionSection() {
  const navigate = useNavigate();
  return (
    <section className="py-40 px-8 bg-brand-beige">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        <div className="w-full md:w-1/2">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Signature Focus</h2>
          </FadeIn>
          <TextReveal>
            <div className="overflow-hidden mb-8">
              <h3 className="reveal-line font-display text-4xl md:text-6xl font-light leading-tight">The Heritage Series</h3>
            </div>
          </TextReveal>
          <FadeIn delay={0.3} className="space-y-6 text-brand-charcoal/70 font-light leading-relaxed">
            <p>
              The Heritage Series strips away all excess to reveal the structural poetry of solid wood. Inspired by mid-century Danish mastery, we utilize traditional joinery methods that allow the furniture to breathe and move with the seasons.
            </p>
            <p>
              Every surface is hand-sanded and treated with a proprietary blend of organic linseed oil and beeswax, ensuring the wood develops a rich patina over generations.
            </p>
          </FadeIn>
          <FadeIn delay={0.6} className="mt-12">
            <MagneticButton onClick={() => navigate('/craftsmanship')} className="border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-ivory">
              Read The Story
            </MagneticButton>
          </FadeIn>
        </div>
        <FadeIn className="w-full md:w-1/2 aspect-[3/4]">
          <img loading="lazy" src={IMAGES.chair} alt="Heritage Series" className="w-full h-full object-cover grayscale mix-blend-multiply opacity-90" />
        </FadeIn>
      </div>
    </section>
  );
}

function ProductGridSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  // State from URL or default
  const activeCategory = searchParams.get('category') || 'All';
  const activeMaterial = searchParams.get('material') || 'All';
  const maxPrice = searchParams.get('price') || 10000;
  
  const categories = ['All', 'Living', 'Dining', 'Bedroom', 'Workspace'];
  const materials = ['All', 'Solid Oak', 'Walnut', 'Leather', 'Natural Linen'];
  
  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'All' || value === 10000) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };
  
  const resetFilters = () => {
    setSearchParams(new URLSearchParams());
    setIsMobileFiltersOpen(false);
  };

  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      const categoryMatch = activeCategory === 'All' || p.collection === activeCategory;
      const materialMatch = activeMaterial === 'All' || p.material === activeMaterial;
      const priceMatch = p.price <= parseInt(maxPrice);
      return categoryMatch && materialMatch && priceMatch;
    });
  }, [activeCategory, activeMaterial, maxPrice]);

  return (
    <section id="archive" className="py-32 px-8 bg-brand-ivory min-h-screen relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        {/* Desktop Sidebar Filters */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-32 space-y-12">
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6">Categories</h3>
              <div className="flex flex-col gap-4">
                {categories.map(cat => (
                  <button key={cat} onClick={() => handleFilterChange('category', cat)} className={cn("text-left text-sm transition-colors", activeCategory === cat ? "text-brand-charcoal font-medium" : "text-brand-charcoal/50 hover:text-brand-charcoal")}>{cat}</button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6">Materials</h3>
              <div className="flex flex-col gap-4">
                {materials.map(mat => (
                  <button key={mat} onClick={() => handleFilterChange('material', mat)} className={cn("text-left text-sm transition-colors", activeMaterial === mat ? "text-brand-charcoal font-medium" : "text-brand-charcoal/50 hover:text-brand-charcoal")}>{mat}</button>
                ))}
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs uppercase tracking-[0.2em] font-medium">Max Price</h3>
                <span className="text-xs text-brand-charcoal/50">${maxPrice}</span>
              </div>
              <input type="range" min="500" max="10000" step="100" value={maxPrice} onChange={(e) => handleFilterChange('price', e.target.value)} className="w-full accent-brand-charcoal" />
            </div>
            {(activeCategory !== 'All' || activeMaterial !== 'All' || maxPrice != 10000) && (
              <button onClick={resetFilters} className="text-xs uppercase tracking-widest text-brand-charcoal/50 hover:text-brand-charcoal transition-colors border-b border-transparent hover:border-brand-charcoal pb-1">Reset Filters</button>
            )}
          </div>
        </div>
        
        {/* Mobile Filter Toggle */}
        <div className="md:hidden flex justify-between items-center border-b border-brand-charcoal/10 pb-6 mb-8">
          <h2 className="font-display text-3xl font-light">The Archive</h2>
          <button onClick={() => setIsMobileFiltersOpen(true)} className="text-xs uppercase tracking-widest font-medium border px-4 py-2 rounded-full border-brand-charcoal/20">Filters</button>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="hidden md:flex justify-between items-end mb-16 border-b border-brand-charcoal/10 pb-8 gap-8">
            <h2 className="font-display text-4xl font-light">The Archive <span className="text-xl text-brand-charcoal/40">({filteredProducts.length})</span></h2>
          </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                key={product.id}
                onClick={() => navigate('/collections/' + product.id)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/5] overflow-hidden bg-brand-beige mb-6 relative">
                  <img 
                    loading="lazy"
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
                </div>
                <div className="flex justify-between items-start flex-1">
                  <div>
                    <h4 className="font-display text-xl font-light group-hover:text-brand-charcoal/70 transition-colors">{product.name}</h4>
                    <p className="text-xs uppercase tracking-widest text-brand-charcoal/40 mt-2">{product.collection} · {product.material}</p>
                  </div>
                  <span className="text-sm font-medium">{product.formattedPrice}</span>
                </div>
              </motion.div>
            ))}
            {filteredProducts.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full text-center py-32">
                <p className="text-brand-charcoal/50 text-lg font-light mb-6">No pieces match your specific criteria.</p>
                <button onClick={resetFilters} className="text-sm font-medium uppercase tracking-widest border-b border-brand-charcoal pb-1">Clear Filters</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        </div>
      </div>
      
      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-charcoal/20 backdrop-blur-sm md:hidden flex justify-end"
          >
            <motion.div 
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-4/5 max-w-sm h-full bg-brand-ivory p-8 overflow-y-auto flex flex-col gap-12"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-display text-2xl font-light">Filters</h3>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 -mr-2">✕</button>
              </div>
              
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6 text-brand-charcoal/50">Categories</h3>
                <div className="flex flex-col gap-4">
                  {categories.map(cat => (
                    <button key={cat} onClick={() => handleFilterChange('category', cat)} className={cn("text-left text-sm transition-colors", activeCategory === cat ? "text-brand-charcoal font-medium" : "text-brand-charcoal/50 hover:text-brand-charcoal")}>{cat}</button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-medium mb-6 text-brand-charcoal/50">Materials</h3>
                <div className="flex flex-col gap-4">
                  {materials.map(mat => (
                    <button key={mat} onClick={() => handleFilterChange('material', mat)} className={cn("text-left text-sm transition-colors", activeMaterial === mat ? "text-brand-charcoal font-medium" : "text-brand-charcoal/50 hover:text-brand-charcoal")}>{mat}</button>
                  ))}
                </div>
              </div>
              
              <div className="mt-auto pt-8 border-t border-brand-charcoal/10">
                <button onClick={() => setIsMobileFiltersOpen(false)} className="w-full bg-brand-charcoal text-brand-ivory py-4 text-xs font-medium uppercase tracking-[0.2em]">View {filteredProducts.length} Results</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function EditorialStorySection() {
  return (
    <section className="py-40 px-8 bg-brand-charcoal text-brand-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
        <FadeIn className="order-2 md:order-1 aspect-square md:aspect-auto md:h-[800px] w-full">
          <img loading="lazy" src={IMAGES.dining} alt="Craftsmanship" className="w-full h-full object-cover grayscale brightness-75" />
        </FadeIn>
        <div className="order-1 md:order-2">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-6">Our Promise</h2>
          </FadeIn>
          <TextReveal>
            <div className="overflow-hidden mb-12">
              <h3 className="reveal-line font-display text-4xl md:text-5xl font-light leading-tight">Built to Endure</h3>
            </div>
          </TextReveal>
          <FadeIn delay={0.3} className="space-y-8 text-brand-ivory/70 font-light leading-relaxed">
            <div>
              <h4 className="text-lg font-medium text-brand-ivory mb-2">Design Philosophy</h4>
              <p>We reject the culture of fast furniture. Our designs are strictly minimal, ensuring they remain relevant across generations and changing interior trends.</p>
            </div>
            <div>
              <h4 className="text-lg font-medium text-brand-ivory mb-2">Sustainable Production</h4>
              <p>Sourced exclusively from FSC-certified European forests. We utilize solar-powered workshops and zero-waste cutting techniques to minimize our footprint.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function MaterialPaletteSection() {
  const materials = [
    { name: 'Solid Oak', image: IMAGES.bedroom },
    { name: 'Walnut', image: IMAGES.workspace },
    { name: 'Travertine Stone', image: IMAGES.hero },
    { name: 'Natural Linen', image: IMAGES.livingDetail },
    { name: 'Leather', image: IMAGES.chair },
  ];

  return (
    <section className="py-32 px-8 bg-brand-ivory border-t border-brand-charcoal/10">
      <FadeIn className="text-center mb-20 max-w-2xl mx-auto">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Material Palette</h2>
        <h3 className="font-display text-4xl font-light mb-6">The Elements of Luxury</h3>
        <p className="text-brand-charcoal/60 font-light">Honest materials that patina gracefully, telling the story of the lives lived around them.</p>
      </FadeIn>
      
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-8 md:gap-16">
        {materials.map((mat, i) => (
          <FadeIn key={mat.name} delay={i * 0.15} className="group cursor-pointer flex flex-col items-center text-center">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden mb-6 relative border border-brand-charcoal/10">
              <img loading="lazy" src={mat.image} alt={mat.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
            </div>
            <h4 className="font-display text-xl font-light">{mat.name}</h4>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ClientSpacesSection() {
  return (
    <section className="py-0 relative h-[70vh] bg-brand-charcoal overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
         <img src={IMAGES.hero} alt="Client Space" className="w-full h-full object-cover opacity-40 mix-blend-luminosity" />
      </div>
      <div className="relative z-10 text-center text-brand-ivory max-w-3xl px-8">
        <FadeIn>
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-12">Client Spaces</h2>
          <h3 className="font-display text-3xl md:text-5xl font-light leading-snug">
            "The minimalist aesthetic of Lumora pieces allows the architecture of our home to truly breathe."
          </h3>
          <p className="mt-12 text-xs uppercase tracking-[0.2em] text-brand-ivory/60">Residence No. 04 — Milan</p>
        </FadeIn>
      </div>
    </section>
  );
}

function CallToActionSection() {
  const navigate = useNavigate();
  return (
    <section className="py-40 px-8 bg-brand-beige flex items-center justify-center text-center">
      <div className="max-w-3xl">
        <TextReveal>
          <div className="overflow-hidden mb-12">
            <h2 className="reveal-line font-display text-5xl md:text-7xl font-light leading-tight text-brand-charcoal">
              Discover Furniture Designed for Generations.
            </h2>
          </div>
        </TextReveal>
        <FadeIn delay={0.5} className="flex flex-col sm:flex-row justify-center gap-6 mt-8">
          <MagneticButton onClick={() => {
            const archive = document.getElementById('archive');
            if (archive) archive.scrollIntoView({ behavior: 'smooth' });
          }} className="bg-brand-charcoal text-brand-ivory hover:bg-brand-oak hover:text-brand-ivory border-none">
            Explore Products
          </MagneticButton>
          <MagneticButton onClick={() => navigate('/contact')} className="border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-ivory">
            Book Design Consultation
          </MagneticButton>
        </FadeIn>
      </div>
    </section>
  );
}
