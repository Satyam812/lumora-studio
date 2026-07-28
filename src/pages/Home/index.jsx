import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { FadeIn } from '../../components/ui/FadeIn';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { Picture } from '../../components/ui/Picture';
import { TextReveal } from '../../components/ui/TextReveal';
import { cn } from '../../utils/cn';
import { validateEmail } from '../../utils/validation';

export function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <BrandStorySection />
      <FeaturedCollectionsSection />
      <SignatureProductSection />
      <MaterialsSection />
      <DesignProcessSection />
      <FeaturedProductsSection />
      <ClientStoriesSection />
      <JournalSection />
      <NewsletterSection />
    </div>
  );
}

function HeroSection() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const navigate = useNavigate();

  return (
    <section ref={container} className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div 
        style={{ y }} 
        className="absolute inset-0 z-0 h-[120%]"
      >
        <Picture 
          src="/images/hero_living_room_1782662898658.png" 
          alt="Minimalist Living Room" 
          loading="eager"
        />
        <div className="absolute inset-0 bg-black/20" />
      </motion.div>
      
      <div className="relative z-10 w-full max-w-7xl px-8 mt-24">
        <div className="max-w-3xl">
          <TextReveal>
            <div className="overflow-hidden mb-2">
              <h1 className="reveal-line font-display text-5xl md:text-7xl lg:text-8xl font-light text-brand-ivory leading-[1.1]">
                Furniture Designed
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="reveal-line font-display text-5xl md:text-7xl lg:text-8xl font-light text-brand-ivory leading-[1.1]">
                to Outlive Trends.
              </h1>
            </div>
          </TextReveal>
          
          <FadeIn delay={1.5} className="mt-8 text-brand-ivory/80 text-lg md:text-xl font-light max-w-xl leading-relaxed">
            Craftsmanship, materials, and timeless design coming together to elevate your modern living experience.
          </FadeIn>
          
          <FadeIn delay={1.8} className="mt-12 flex gap-6">
            <MagneticButton onClick={() => navigate('/collections')} className="bg-brand-ivory text-brand-charcoal hover:bg-brand-oak hover:text-brand-ivory border-none">
              View Collection
            </MagneticButton>
            <MagneticButton onClick={() => navigate('/about')} className="border-brand-ivory text-brand-ivory hover:bg-brand-ivory hover:text-brand-charcoal">
              Discover Our Story
            </MagneticButton>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// Stubs for other sections, I will implement them next.
function BrandStorySection() {
  return (
    <section className="py-32 px-8 bg-brand-ivory flex items-center justify-center">
      <div className="max-w-4xl text-center">
        <FadeIn y={30}>
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-12">Our Philosophy</h2>
        </FadeIn>
        <TextReveal>
          <div className="overflow-hidden mb-2">
            <p className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">We believe that true luxury</p>
          </div>
          <div className="overflow-hidden mb-2">
            <p className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">lies in the quiet details.</p>
          </div>
          <div className="overflow-hidden mb-2">
            <p className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">Craftsmanship that speaks,</p>
          </div>
          <div className="overflow-hidden">
            <p className="reveal-line font-display text-3xl md:text-5xl font-light leading-snug">materials that endure.</p>
          </div>
        </TextReveal>
        <FadeIn delay={0.5} y={30} className="mt-16 text-brand-charcoal/70 font-light max-w-2xl mx-auto leading-relaxed">
          At Lumora Studio, every piece is a testament to sustainable practices, natural materials, and the timeless philosophy of reduction. We strip away the unnecessary so you can live with the essential.
        </FadeIn>
      </div>
    </section>
  );
}

function FeaturedCollectionsSection() {
  const collections = [
    { title: 'Living', image: '/images/collection_living_1782662943637.png', aspect: 'aspect-[3/4]', mt: 'mt-0' },
    { title: 'Dining', image: '/images/collection_dining_1782662921993.png', aspect: 'aspect-square', mt: 'md:mt-32' },
    { title: 'Bedroom', image: '/images/collection_bedroom_1782662955606.png', aspect: 'aspect-[4/5]', mt: 'mt-0' },
    { title: 'Workspace', image: '/images/collection_workspace_1782662968170.png', aspect: 'aspect-video', mt: 'md:mt-24' },
  ];
  const navigate = useNavigate();

  return (
    <section className="py-24 px-8 md:px-16 bg-brand-beige" id="collections">
      <FadeIn>
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal mb-16 text-center">Featured Collections</h2>
      </FadeIn>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 max-w-7xl mx-auto">
        {collections.map((item, index) => (
          <FadeIn key={item.title} delay={index * 0.2} className={cn("group cursor-pointer", item.mt)} onClick={() => navigate('/collections')}>
            <div className={cn("overflow-hidden relative", item.aspect)}>
              <Picture 
                src={item.image} 
                alt={item.title} 
                className="transition-transform duration-[1500ms] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            <div className="mt-6 flex items-center justify-between">
              <h3 className="font-display text-2xl font-light">{item.title}</h3>
              <span className="text-xs uppercase tracking-[0.2em] opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">Explore</span>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
function SignatureProductSection() {
  const navigate = useNavigate();
  return (
    <section className="py-32 px-8 bg-brand-ivory">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <FadeIn className="flex-1 w-full relative">
          <div className="aspect-[4/5] overflow-hidden bg-brand-beige">
            <img 
              src="/images/signature_lounge_chair_1782662910253.png" 
              alt="Signature Lounge Chair" 
              className="w-full h-full object-cover object-center"
            />
          </div>
        </FadeIn>
        
        <div className="flex-1">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Iconic Design</h2>
          </FadeIn>
          <TextReveal>
            <div className="overflow-hidden mb-8">
              <h3 className="reveal-line font-display text-4xl md:text-6xl font-light">The Lumora Lounge</h3>
            </div>
          </TextReveal>
          
          <FadeIn delay={0.3} className="space-y-6 text-brand-charcoal/70 font-light leading-relaxed max-w-lg mb-12">
            <p>
              A masterpiece of restraint and ergonomic perfection. Carved from a single piece of sustainably sourced walnut and upholstered in premium full-grain leather.
            </p>
            <p>
              Designed to age beautifully, adapting to your form over time, it represents the pinnacle of our design philosophy.
            </p>
            
            <div className="pt-8 border-t border-brand-charcoal/10 flex flex-col gap-2 text-sm uppercase tracking-widest text-brand-charcoal/50">
              <div className="flex justify-between"><span>Material</span><span className="text-brand-charcoal">Solid Walnut & Leather</span></div>
              <div className="flex justify-between"><span>Crafted</span><span className="text-brand-charcoal">Copenhagen, DK</span></div>
              <div className="flex justify-between"><span>Lead Time</span><span className="text-brand-charcoal">12-16 Weeks</span></div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.6}>
            <MagneticButton onClick={() => navigate('/collections/product-1')} className="border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-ivory">
              Discover The Chair
            </MagneticButton>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function MaterialsSection() {
  const materials = [
    { name: 'Solid Oak', desc: 'Sustainably harvested, hand-finished to highlight natural grain.' },
    { name: 'Walnut', desc: 'Deep, rich tones that warm the space and age gracefully.' },
    { name: 'Natural Stone', desc: 'Travertine and marble sourced directly from Italian quarries.' },
    { name: 'Pure Linen', desc: 'Breathable, durable, and effortlessly elegant fabric.' },
    { name: 'Full-Grain Leather', desc: 'Soft yet resilient, developing a unique patina over time.' }
  ];

  return (
    <section className="py-32 px-8 bg-brand-charcoal text-brand-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-8">Our Materials</h2>
            <h3 className="font-display text-4xl md:text-5xl font-light mb-8">Nature's Canvas</h3>
            <p className="text-brand-ivory/70 font-light leading-relaxed mb-12">
              We source only the finest natural materials. Imperfections are celebrated as proof of authenticity. Each material is chosen for its ability to age beautifully and tell a story.
            </p>
            <div className="w-full h-[400px] overflow-hidden">
                <img 
                  src="/images/collection_workspace_1782662968170.png" 
                  alt="Material Detail" 
                  className="w-full h-full object-cover object-center grayscale contrast-125 brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
                />
            </div>
          </FadeIn>
        </div>
        
        <div className="md:w-2/3">
          <div className="flex flex-col">
            {materials.map((mat, i) => (
              <FadeIn key={mat.name} delay={i * 0.15} className="group border-b border-brand-ivory/20 py-8 flex flex-col md:flex-row md:items-center justify-between cursor-pointer hover:border-brand-ivory/60 transition-colors">
                <h4 className="font-display text-3xl md:text-5xl font-light text-brand-ivory/50 group-hover:text-brand-ivory transition-colors md:w-1/3">{mat.name}</h4>
                <p className="mt-4 md:mt-0 font-light text-brand-ivory/60 group-hover:text-brand-ivory/90 md:w-2/3 md:pl-12 transition-colors">
                  {mat.desc}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function DesignProcessSection() {
  const steps = [
    { num: '01', title: 'Sketch', desc: 'Every piece begins as a simple line on paper, exploring form, proportion, and utility.' },
    { num: '02', title: 'Material Selection', desc: 'We source only the finest sustainable woods, stones, and fabrics, ensuring longevity.' },
    { num: '03', title: 'Hand Crafting', desc: 'Master artisans shape and assemble each piece with meticulous care and traditional techniques.' },
    { num: '04', title: 'Finishing', desc: 'Hand-applied natural oils and waxes protect and enhance the organic beauty of the materials.' },
    { num: '05', title: 'Delivery', desc: 'White-glove delivery ensures your piece arrives in perfect condition, ready for life.' },
  ];

  return (
    <section className="py-32 px-8 bg-brand-ivory">
      <div className="max-w-5xl mx-auto">
        <FadeIn className="text-center mb-24">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">The Journey</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light">From Concept to Creation</h3>
        </FadeIn>
        
        <div className="flex flex-col gap-16">
          {steps.map((step, i) => (
            <FadeIn key={step.num} delay={0.1} className="flex flex-col md:flex-row gap-6 md:gap-16 items-start md:items-center">
              <span className="font-display text-5xl md:text-7xl font-light text-brand-charcoal/10 w-24">{step.num}</span>
              <div className="flex-1 md:border-t border-brand-charcoal/10 md:pt-8 flex flex-col md:flex-row justify-between gap-4">
                <h4 className="font-display text-2xl font-light">{step.title}</h4>
                <p className="text-brand-charcoal/60 font-light max-w-sm">{step.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedProductsSection() {
  const products = [
    { name: 'Aero Lounge', material: 'Walnut & Leather', price: '$2,400', image: '/images/signature_lounge_chair_1782662910253.png' },
    { name: 'Oblique Table', material: 'Solid Oak', price: '$3,800', image: '/images/collection_dining_1782662921993.png' },
    { name: 'Koto Bed', material: 'Oak & Linen', price: '$4,200', image: '/images/collection_bedroom_1782662955606.png' },
    { name: 'Strata Desk', material: 'Walnut', price: '$2,900', image: '/images/collection_workspace_1782662968170.png' },
    { name: 'Lumen Sofa', material: 'Linen & Steel', price: '$5,100', image: '/images/hero_living_room_1782662898658.png' },
    { name: 'Forma Chair', material: 'Ash Wood', price: '$850', image: '/images/collection_living_1782662943637.png' },
  ];
  const navigate = useNavigate();

  return (
    <section className="py-32 px-8 bg-brand-beige">
      <FadeIn className="text-center mb-20">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Curated Selection</h2>
        <h3 className="font-display text-4xl font-light">Featured Pieces</h3>
      </FadeIn>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {products.map((product, i) => (
          <FadeIn key={product.name} delay={i * 0.1} className="group cursor-pointer" onClick={() => navigate('/collections/product-' + i)}>
            <div className="aspect-[4/5] overflow-hidden bg-brand-ivory mb-6 relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-display text-xl font-light">{product.name}</h4>
                <p className="text-sm text-brand-charcoal/50 mt-1">{product.material}</p>
              </div>
              <span className="text-sm">{product.price}</span>
            </div>
          </FadeIn>
        ))}
      </div>
      
      <div className="mt-24 flex justify-center">
        <MagneticButton onClick={() => navigate('/collections')}>View All Products</MagneticButton>
      </div>
    </section>
  );
}

function ClientStoriesSection() {
  return (
    <section className="py-40 px-8 bg-brand-charcoal text-brand-ivory text-center flex flex-col items-center justify-center min-h-[70vh]">
      <FadeIn className="max-w-4xl mx-auto">
        <div className="mb-12 opacity-50">
          {/* Simple quote icon */}
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.017 18L14.017 10.609C14.017 4.905 17.748 1.039 23 0L23.995 2.151C21.563 3.068 20 5.789 20 8H24V18H14.017ZM0 18V10.609C0 4.905 3.748 1.038 9 0L9.996 2.151C7.563 3.068 6 5.789 6 8H9.983L9.983 18L0 18Z" />
          </svg>
        </div>
        <h3 className="font-display text-3xl md:text-5xl font-light leading-snug mb-12">
          "The Lumora Lounge completely transformed my reading space. It's not just furniture; it's a piece of art that invites you to slow down."
        </h3>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-ivory/50">Sarah J., Stockholm</p>
      </FadeIn>
    </section>
  );
}

function JournalSection() {
  const articles = [
    { title: 'The Art of Slow Living', date: 'Oct 12', image: '/images/hero_living_room_1782662898658.png' },
    { title: 'Exploring Natural Travertine', date: 'Sep 28', image: '/images/collection_workspace_1782662968170.png' },
    { title: 'A Visit to Our Copenhagen Studio', date: 'Sep 14', image: '/images/collection_living_1782662943637.png' },
  ];
  const navigate = useNavigate();

  return (
    <section className="py-32 px-8 bg-brand-ivory">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="flex justify-between items-end mb-16 border-b border-brand-charcoal/10 pb-8">
          <h2 className="font-display text-4xl font-light">Journal</h2>
          <Link to="/journal" className="text-xs uppercase tracking-[0.2em] hover:opacity-50 transition-opacity">Read All</Link>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {articles.map((article, i) => (
            <FadeIn key={article.title} delay={i * 0.15} className="group cursor-pointer" onClick={() => navigate('/journal')}>
              <div className="aspect-[4/3] overflow-hidden bg-brand-beige mb-6">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
              </div>
              <div className="flex justify-between items-start mt-4">
                <h3 className="font-display text-xl font-light max-w-[80%] group-hover:text-brand-charcoal/70 transition-colors">{article.title}</h3>
                <span className="text-xs text-brand-charcoal/40 uppercase tracking-wider">{article.date}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const emailError = validateEmail(email);
    if (emailError) {
      setError(emailError);
      return;
    }
    
    setError(null);
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setEmail('');
    }, 1500);
  };

  const handleBlur = () => {
    if (email) {
      setError(validateEmail(email));
    }
  };

  return (
    <section className="py-40 px-8 bg-brand-beige text-center">
      <FadeIn className="max-w-2xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-light mb-6">Join The Studio</h2>
        <p className="text-brand-charcoal/60 font-light mb-12">Subscribe to receive updates on new collections, exclusive journal entries, and design inspiration.</p>
        
        <div className="min-h-[60px] relative">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center gap-4 relative" 
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="flex flex-col md:flex-row gap-4 justify-center w-full relative">
                  <div className="relative w-full md:w-96">
                    <input 
                      type="email" 
                      placeholder="Your Email Address" 
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      onBlur={handleBlur}
                      aria-invalid={error ? "true" : "false"}
                      aria-describedby={error ? "newsletter-error" : undefined}
                      className={cn(
                        "bg-transparent border-b px-4 py-3 text-center md:text-left focus:outline-none w-full text-sm transition-colors",
                        error ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                      )}
                    />
                    <AnimatePresence>
                      {error && (
                        <motion.span 
                          initial={{ opacity: 0, y: -5 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          exit={{ opacity: 0, y: -5 }}
                          id="newsletter-error" 
                          className="absolute left-0 -bottom-6 text-xs text-red-500/80 w-full text-center md:text-left"
                        >
                          {error}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <MagneticButton isLoading={isSubmitting} className="px-12 py-3 mt-8 md:mt-0">
                    Subscribe
                  </MagneticButton>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="text-brand-charcoal font-light flex items-center justify-center gap-3 h-full pt-4"
              >
                <span className="w-2 h-2 rounded-full bg-brand-charcoal" />
                Thank you for subscribing.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </FadeIn>
    </section>
  );
}
