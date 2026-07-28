import React, { useRef, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FadeIn } from '../../components/ui/FadeIn';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { TextReveal } from '../../components/ui/TextReveal';
import { cn } from '../../utils/cn';
import { products } from '../../data/products';
import { Lightbox } from '../../components/ui/Lightbox';
import { validateEmail, validatePhone, validateRequired, validateLength } from '../../utils/validation';

// Shared images mapping
const IMAGES = {
  hero: '/images/hero_living_room_1782662898658.png',
  chair: '/images/signature_lounge_chair_1782662910253.png',
  dining: '/images/collection_dining_1782662921993.png',
  livingDetail: '/images/collection_living_1782662943637.png',
  bedroom: '/images/collection_bedroom_1782662955606.png',
  workspace: '/images/collection_workspace_1782662968170.png'
};

export function Product() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const product = products.find(p => p.id === parseInt(productId));

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-ivory text-brand-charcoal">
        <h1 className="font-display text-4xl mb-6">Product Not Found</h1>
        <MagneticButton onClick={() => navigate('/collections')} className="border-brand-charcoal">
          Return to Collections
        </MagneticButton>
      </div>
    );
  }

  // Calculate next/prev
  const currentIndex = products.findIndex(p => p.id === product.id);
  const prevProduct = currentIndex > 0 ? products[currentIndex - 1] : products[products.length - 1];
  const nextProduct = currentIndex < products.length - 1 ? products[currentIndex + 1] : products[0];

  return (
    <div className="w-full bg-brand-ivory overflow-hidden">
      <ProductHeroSection product={product} />
      <ProductStorySection product={product} />
      <ImageGallerySection product={product} />
      <ProductMaterialsSection />
      <ProductSpecificationsSection product={product} />
      <CraftsmanshipTimelineSection />
      <DesignerSection product={product} />
      <RelatedProductsSection currentProduct={product} />
      <CareGuideSection />
      <DesignConsultationSection />
      
      {/* Prev / Next Navigation */}
      <section className="py-24 px-8 bg-brand-ivory border-t border-brand-charcoal/10 pb-40 md:pb-24">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to={`/collections/${prevProduct.id}`} className="group flex flex-col">
            <span className="text-xs uppercase tracking-widest text-brand-charcoal/50 group-hover:text-brand-charcoal transition-colors mb-2">Previous</span>
            <span className="font-display text-2xl md:text-4xl font-light text-brand-charcoal">{prevProduct.name}</span>
          </Link>
          <Link to={`/collections/${nextProduct.id}`} className="group flex flex-col items-end text-right">
            <span className="text-xs uppercase tracking-widest text-brand-charcoal/50 group-hover:text-brand-charcoal transition-colors mb-2">Next</span>
            <span className="font-display text-2xl md:text-4xl font-light text-brand-charcoal">{nextProduct.name}</span>
          </Link>
        </div>
      </section>
      
      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-brand-ivory/90 backdrop-blur-md border-t border-brand-charcoal/10 md:hidden z-40 pb-safe">
        <button 
          onClick={() => {
            const form = document.getElementById('consultation-form');
            if (form) form.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-full bg-brand-charcoal text-brand-ivory py-4 uppercase tracking-widest text-xs"
        >
          Book Consultation
        </button>
      </div>
    </div>
  );
}

function ProductHeroSection({ product }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const navigate = useNavigate();

  return (
    <section ref={container} className="relative h-screen w-full flex flex-col md:flex-row items-center pt-24 px-8 md:px-16 gap-16 max-w-[1600px] mx-auto">
      <div className="w-full md:w-1/2 flex flex-col justify-center h-full z-10">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">{product.collection}</p>
        </FadeIn>
        <TextReveal>
          <div className="overflow-hidden mb-6">
            <h1 className="reveal-line font-display text-5xl md:text-7xl lg:text-8xl font-light text-brand-charcoal leading-[1.1]">
              {product.name}
            </h1>
          </div>
        </TextReveal>
        
        <FadeIn delay={0.6} className="space-y-6 mt-8 border-t border-brand-charcoal/10 pt-8 max-w-md">
          <div className="flex justify-between text-sm">
            <span className="text-brand-charcoal/50">Designer</span>
            <span className="font-medium">{product.designer}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-brand-charcoal/50">Material</span>
            <span className="font-medium">{product.material}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-brand-charcoal/50">Starting Price</span>
            <span className="font-medium">{product.formattedPrice}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-brand-charcoal/50">Availability</span>
            <span className="font-medium">{product.availability}</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.9} className="flex flex-col sm:flex-row gap-6 mt-16">
          <MagneticButton onClick={() => navigate('/contact')} className="bg-brand-charcoal text-brand-ivory hover:bg-brand-oak border-none px-8">
            Request Catalogue
          </MagneticButton>
          <MagneticButton onClick={() => navigate('/contact')} className="border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-ivory px-8">
            Book Consultation
          </MagneticButton>
        </FadeIn>
      </div>

      <motion.div style={{ y }} className="w-full md:w-1/2 h-[60vh] md:h-[85vh] relative overflow-hidden bg-brand-beige">
        <img 
          src={product.images.hero} 
          alt={product.name} 
          className="absolute inset-0 w-full h-full object-cover object-center mix-blend-multiply opacity-90"
        />
      </motion.div>
    </section>
  );
}

function ProductStorySection({ product }) {
  return (
    <section className="py-32 px-8 bg-brand-charcoal text-brand-ivory">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-24">
        <div className="w-full md:w-1/2">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-6">The Philosophy</h2>
          </FadeIn>
          <TextReveal>
            <div className="overflow-hidden mb-8">
              <h3 className="reveal-line font-display text-4xl md:text-5xl font-light leading-tight">
                A Study in Restraint and Proportion
              </h3>
            </div>
          </TextReveal>
          <FadeIn delay={0.3} className="space-y-6 text-brand-ivory/70 font-light leading-relaxed">
            <p>
              The {product.name} was born from a desire to reduce a lounge chair to its absolute essential elements without compromising on comfort or structural integrity. 
            </p>
            <p>
              By observing the natural curve of the human spine, the backrest was meticulously shaped from solid wood, creating a piece that provides ergonomic support while maintaining an impossibly light visual footprint.
            </p>
          </FadeIn>
        </div>
        
        <FadeIn className="w-full md:w-1/2 aspect-[4/5] overflow-hidden">
          <img src={product.images.detail1} alt="Craftsmanship Detail" className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000" />
        </FadeIn>
      </div>
    </section>
  );
}

function ImageGallerySection({ product }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const galleryImages = [
    product.images.lifestyle,
    product.images.detail2,
    product.images.detail1,
    product.images.hero
  ];

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <section className="py-32 px-8 bg-brand-beige">
        <FadeIn className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Main large image */}
            <div className="md:col-span-8 aspect-[16/9] overflow-hidden group cursor-pointer" onClick={() => openLightbox(0)}>
              <img loading="lazy" src={galleryImages[0]} alt="Lifestyle" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            {/* Side vertical image */}
            <div className="md:col-span-4 aspect-[3/4] overflow-hidden group cursor-pointer" onClick={() => openLightbox(1)}>
              <img loading="lazy" src={galleryImages[1]} alt="Detail" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            {/* Two bottom images */}
            <div className="md:col-span-6 aspect-square overflow-hidden group cursor-pointer" onClick={() => openLightbox(2)}>
              <img loading="lazy" src={galleryImages[2]} alt="Context" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
            <div className="md:col-span-6 aspect-square overflow-hidden group cursor-pointer" onClick={() => openLightbox(3)}>
              <img loading="lazy" src={galleryImages[3]} alt="Angle" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </div>
          </div>
        </FadeIn>
      </section>

      <Lightbox 
        images={galleryImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((prev) => (prev + 1) % galleryImages.length)}
        onPrev={() => setLightboxIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
      />
    </>
  );
}

function ProductMaterialsSection() {
  const materials = [
    { name: 'Solid Oak', desc: 'Sustainably sourced from European forests. Air-dried for 2 years.', img: IMAGES.bedroom },
    { name: 'Walnut', desc: 'Rich, dark grain that develops a unique patina over decades of use.', img: IMAGES.workspace },
    { name: 'Travertine', desc: 'Porous, warm natural stone cut directly from Italian quarries.', img: IMAGES.hero },
    { name: 'Full-Grain Leather', desc: 'Aniline-dyed leather that remains breathable and incredibly soft.', img: IMAGES.chair },
    { name: 'Natural Linen', desc: 'Heavyweight Belgian linen, offering tactile warmth and durability.', img: IMAGES.livingDetail },
    { name: 'Solid Brass', desc: 'Unlacquered brass hardware that will oxidize and age beautifully.', img: IMAGES.dining },
  ];

  return (
    <section className="py-32 px-8 bg-brand-ivory border-t border-brand-charcoal/10">
      <div className="max-w-7xl mx-auto">
        <FadeIn className="mb-16">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Material Selection</h2>
          <h3 className="font-display text-4xl font-light">Honest Materials</h3>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {materials.map((mat, i) => (
            <FadeIn key={mat.name} delay={i * 0.1} className="group cursor-pointer">
              <div className="aspect-square overflow-hidden mb-6 relative">
                <img loading="lazy" src={mat.img} alt={mat.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
              </div>
              <h4 className="font-display text-xl font-light mb-2">{mat.name}</h4>
              <p className="text-sm text-brand-charcoal/60 leading-relaxed">{mat.desc}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductSpecificationsSection({ product }) {
  const specs = [
    { label: 'Dimensions', value: 'W 78cm × D 82cm × H 74cm' },
    { label: 'Seat Height', value: '38cm' },
    { label: 'Weight', value: '18 kg (40 lbs)' },
    { label: 'Wood Finish', value: 'Natural Oil & Beeswax' },
    { label: 'Assembly', value: 'Delivered Fully Assembled' },
    { label: 'Warranty', value: '10-Year Structural Warranty' },
    { label: 'Origin', value: 'Handcrafted in Copenhagen, DK' },
    { label: 'Lead Time', value: '12-16 Weeks' },
  ];

  return (
    <section className="py-32 px-8 bg-brand-charcoal text-brand-ivory">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-6">Specifications</h2>
            <h3 className="font-display text-4xl font-light mb-6">Technical Details</h3>
          </FadeIn>
        </div>
        <div className="md:w-2/3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
            {specs.map((spec, i) => (
              <FadeIn key={spec.label} delay={i * 0.05} className="border-b border-brand-ivory/20 pb-4">
                <p className="text-xs uppercase tracking-widest text-brand-ivory/50 mb-2">{spec.label}</p>
                <p className="font-medium">{spec.value}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CraftsmanshipTimelineSection() {
  const steps = [
    { num: '01', title: 'Wood Selection', desc: 'Logs are inspected and hand-selected for grain consistency and strength.' },
    { num: '02', title: 'Milling & Drying', desc: 'Wood is milled and air-dried for up to two years to ensure stability.' },
    { num: '03', title: 'Joinery', desc: 'Traditional mortise and tenon joints are cut by master craftsmen.' },
    { num: '04', title: 'Shaping', desc: 'Curves are hand-carved using traditional spokeshaves and rasps.' },
    { num: '05', title: 'Upholstery', desc: 'Premium leather is hand-stitched over high-density natural latex.' },
    { num: '06', title: 'Final Polish', desc: 'The piece is treated with organic linseed oil and carnauba wax.' },
  ];

  return (
    <section className="py-32 px-8 bg-brand-beige">
      <div className="max-w-4xl mx-auto">
        <FadeIn className="text-center mb-24">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">The Process</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light">Craftsmanship Timeline</h3>
        </FadeIn>
        
        <div className="relative border-l border-brand-charcoal/20 ml-4 md:ml-0 md:border-none">
          <div className="flex flex-col gap-12 md:gap-24">
            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={0.1} y={20} className="flex flex-col md:flex-row gap-6 md:gap-16 items-start md:items-center pl-8 md:pl-0">
                <span className="font-display text-4xl md:text-6xl font-light text-brand-charcoal/20 w-20">{step.num}</span>
                <div className="flex-1 md:border-t border-brand-charcoal/20 md:pt-8 flex flex-col md:flex-row justify-between gap-4 w-full">
                  <h4 className="font-display text-2xl font-light md:w-1/3">{step.title}</h4>
                  <p className="text-brand-charcoal/60 font-light md:w-2/3">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function DesignerSection({ product }) {
  return (
    <section className="py-32 px-8 bg-brand-ivory">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <FadeIn className="w-full md:w-5/12 aspect-[3/4] overflow-hidden">
           {/* Abstracting the portrait with a black and white interior detail for artistic flair since no portrait image exists */}
          <img src={IMAGES.livingDetail} alt={product.designer} className="w-full h-full object-cover grayscale contrast-125" />
        </FadeIn>
        <div className="w-full md:w-7/12">
          <FadeIn>
            <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">The Designer</h2>
          </FadeIn>
          <TextReveal>
            <div className="overflow-hidden mb-6">
              <h3 className="reveal-line font-display text-4xl md:text-6xl font-light">{product.designer}</h3>
            </div>
          </TextReveal>
          <FadeIn delay={0.3} className="space-y-6 text-brand-charcoal/70 font-light leading-relaxed">
            <p>
              "Design is not merely about aesthetics; it is a dialogue between human behavior, material truth, and spatial harmony."
            </p>
            <p>
              Based in Copenhagen, Ove Jensen has spent three decades refining a design language that bridges traditional Scandinavian cabinetmaking with modern architectural sensibilities. His works are held in permanent collections globally.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function RelatedProductsSection({ currentProduct }) {
  const relatedProducts = products
    .filter(p => p.collection === currentProduct.collection && p.id !== currentProduct.id)
    .slice(0, 4);

  // If not enough related in same collection, fill with others
  if (relatedProducts.length < 4) {
    const others = products.filter(p => p.id !== currentProduct.id && !relatedProducts.find(r => r.id === p.id));
    relatedProducts.push(...others.slice(0, 4 - relatedProducts.length));
  }

  return (
    <section className="py-32 px-8 bg-brand-beige border-t border-brand-charcoal/10">
      <FadeIn className="text-center mb-20">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Continue Exploring</h2>
        <h3 className="font-display text-4xl font-light">Related Pieces</h3>
      </FadeIn>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
        {relatedProducts.map((product, i) => (
          <FadeIn key={product.id} delay={i * 0.1} className="group cursor-pointer">
            <Link to={`/collections/${product.id}`} className="block">
              <div className="aspect-[4/5] overflow-hidden bg-brand-ivory mb-6 relative">
                <img 
                  loading="lazy"
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-display text-lg font-light">{product.name}</h4>
                  <p className="text-xs text-brand-charcoal/50 mt-1">{product.material}</p>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function CareGuideSection() {
  return (
    <section className="py-32 px-8 bg-brand-charcoal text-brand-ivory">
      <div className="max-w-5xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-6">Care & Maintenance</h2>
          <h3 className="font-display text-4xl font-light mb-12">Designed to Age Beautifully</h3>
          <p className="text-brand-ivory/70 font-light max-w-2xl mx-auto mb-16">
            Natural materials change over time, gaining character and depth. To ensure your piece lasts for generations, minimal but regular care is required.
          </p>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          <FadeIn delay={0.2} className="border-t border-brand-ivory/20 pt-8">
            <h4 className="font-display text-xl mb-4">Wood Care</h4>
            <p className="text-sm text-brand-ivory/60 font-light leading-relaxed">
              Wipe with a slightly damp cloth. Avoid harsh chemicals. Apply our formulated organic beeswax every 6-12 months to nourish the wood and maintain water resistance.
            </p>
          </FadeIn>
          <FadeIn delay={0.4} className="border-t border-brand-ivory/20 pt-8">
            <h4 className="font-display text-xl mb-4">Leather Care</h4>
            <p className="text-sm text-brand-ivory/60 font-light leading-relaxed">
              Keep away from direct, intense sunlight to prevent fading. Dust regularly with a dry cloth. Use a premium leather conditioner sparingly once a year.
            </p>
          </FadeIn>
          <FadeIn delay={0.6} className="border-t border-brand-ivory/20 pt-8">
            <h4 className="font-display text-xl mb-4">Fabric Care</h4>
            <p className="text-sm text-brand-ivory/60 font-light leading-relaxed">
              Vacuum gently with a brush attachment. Blot spills immediately with a clean, dry cloth—never rub. Professional dry cleaning is recommended for deep stains.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function DesignConsultationSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', type: '', message: '' });
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case 'name': return validateRequired(value, 'Name');
      case 'email': return validateEmail(value);
      case 'phone': return validatePhone(value);
      case 'type': return validateRequired(value, 'Project Type');
      case 'message': 
        const reqErr = validateRequired(value, 'Message');
        if (reqErr) return reqErr;
        return validateLength(value, 1000, 'Message');
      default: return null;
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: null }));
    }
  };

  const handleBlur = (e) => {
    const { id, value } = e.target;
    const error = validateField(id, value);
    if (error) {
      setErrors(prev => ({ ...prev, [id]: error }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Focus first error element
      const firstErrorKey = Object.keys(newErrors)[0];
      document.getElementById(firstErrorKey)?.focus();
      return;
    }

    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', type: '', message: '' });
    }, 1500);
  };

  return (
    <section id="consultation-form" className="py-40 px-8 bg-brand-ivory">
      <div className="max-w-3xl mx-auto">
        <FadeIn className="text-center mb-16">
          <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-charcoal/50 mb-6">Personalized Service</h2>
          <h3 className="font-display text-4xl md:text-5xl font-light mb-6">Book a Consultation</h3>
          <p className="text-brand-charcoal/60 font-light">
            Our design advisors are available to assist with space planning, material selection, and bespoke modifications.
          </p>
        </FadeIn>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="space-y-8"
                noValidate
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <input 
                      type="text" id="name" placeholder="Full Name" 
                      value={formData.name} onChange={handleChange} onBlur={handleBlur}
                      aria-invalid={errors.name ? "true" : "false"} aria-describedby={errors.name ? "consult-name-error" : undefined}
                      className={cn(
                        "w-full bg-transparent border-b px-0 py-3 focus:outline-none text-sm transition-colors",
                        errors.name ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                      )} 
                    />
                    <AnimatePresence>{errors.name && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="consult-name-error" className="absolute left-0 -bottom-5 text-xs text-red-500/80">{errors.name}</motion.span>}</AnimatePresence>
                  </div>
                  <div className="relative">
                    <input 
                      type="email" id="email" placeholder="Email Address" 
                      value={formData.email} onChange={handleChange} onBlur={handleBlur}
                      aria-invalid={errors.email ? "true" : "false"} aria-describedby={errors.email ? "consult-email-error" : undefined}
                      className={cn(
                        "w-full bg-transparent border-b px-0 py-3 focus:outline-none text-sm transition-colors",
                        errors.email ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                      )} 
                    />
                    <AnimatePresence>{errors.email && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="consult-email-error" className="absolute left-0 -bottom-5 text-xs text-red-500/80">{errors.email}</motion.span>}</AnimatePresence>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative">
                    <input 
                      type="tel" id="phone" placeholder="Phone Number" 
                      value={formData.phone} onChange={handleChange} onBlur={handleBlur}
                      aria-invalid={errors.phone ? "true" : "false"} aria-describedby={errors.phone ? "consult-phone-error" : undefined}
                      className={cn(
                        "w-full bg-transparent border-b px-0 py-3 focus:outline-none text-sm transition-colors",
                        errors.phone ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                      )} 
                    />
                    <AnimatePresence>{errors.phone && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="consult-phone-error" className="absolute left-0 -bottom-5 text-xs text-red-500/80">{errors.phone}</motion.span>}</AnimatePresence>
                  </div>
                  <div className="relative">
                    <select 
                      id="type"
                      value={formData.type} onChange={handleChange} onBlur={handleBlur}
                      aria-invalid={errors.type ? "true" : "false"} aria-describedby={errors.type ? "consult-type-error" : undefined}
                      className={cn(
                        "w-full bg-transparent border-b px-0 py-3 focus:outline-none text-sm transition-colors appearance-none",
                        errors.type ? "border-red-500/50 focus:border-red-500 text-red-500/70" : "border-brand-charcoal/20 focus:border-brand-charcoal text-brand-charcoal/70"
                      )}
                    >
                      <option value="" disabled>Project Type</option>
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="hospitality">Hospitality</option>
                    </select>
                    <AnimatePresence>{errors.type && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="consult-type-error" className="absolute left-0 -bottom-5 text-xs text-red-500/80">{errors.type}</motion.span>}</AnimatePresence>
                  </div>
                </div>
                <div className="relative">
                  <textarea 
                    id="message" placeholder="Message & Details" rows={4} 
                    value={formData.message} onChange={handleChange} onBlur={handleBlur}
                    aria-invalid={errors.message ? "true" : "false"} aria-describedby={errors.message ? "consult-message-error" : undefined}
                    className={cn(
                      "w-full bg-transparent border-b px-0 py-3 focus:outline-none text-sm transition-colors resize-none",
                      errors.message ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                    )}
                  ></textarea>
                  <div className="absolute right-0 -bottom-5 text-xs text-brand-charcoal/30">{formData.message.length}/1000</div>
                  <AnimatePresence>{errors.message && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="consult-message-error" className="absolute left-0 -bottom-5 text-xs text-red-500/80">{errors.message}</motion.span>}</AnimatePresence>
                </div>
                
                <div className="pt-8 flex justify-center">
                  <MagneticButton isLoading={isSubmitting} type="submit" className="w-full md:w-auto px-16">
                    Request Consultation
                  </MagneticButton>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                className="absolute inset-0 flex flex-col items-center justify-center text-center bg-brand-beige p-12 border border-brand-charcoal/10 rounded-sm"
              >
                <div className="w-16 h-16 rounded-full border border-brand-charcoal flex items-center justify-center mb-8">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4 className="font-display text-3xl font-light mb-4">Request Received</h4>
                <p className="text-brand-charcoal/60 font-light">A design advisor will be in touch within 24 hours.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
