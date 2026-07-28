import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FadeIn } from '../../components/ui/FadeIn';
import { MagneticButton } from '../../components/ui/MagneticButton';
import { TextReveal } from '../../components/ui/TextReveal';
import { cn } from '../../utils/cn';
import { validateEmail, validatePhone, validateRequired, validateLength } from '../../utils/validation';

const IMAGES = {
  hero: '/images/hero_living_room_1782662898658.png',
  chair: '/images/signature_lounge_chair_1782662910253.png',
  dining: '/images/collection_dining_1782662921993.png',
  livingDetail: '/images/collection_living_1782662943637.png',
  bedroom: '/images/collection_bedroom_1782662955606.png',
  workspace: '/images/collection_workspace_1782662968170.png'
};

export function Contact() {
  return (
    <div className="w-full bg-brand-ivory overflow-hidden min-h-screen">
      <ContactHero />
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 px-8 py-32">
        <ContactInformation />
        <ContactForm />
      </div>
      <VisitShowroom />
    </div>
  );
}

function ContactHero() {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={container} className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0 h-[120%]">
        <img src={IMAGES.workspace} alt="Studio Workspace" className="h-full w-full object-cover object-center grayscale brightness-75 opacity-90" />
        <div className="absolute inset-0 bg-brand-charcoal/20 mix-blend-multiply" />
      </motion.div>
      <div className="relative z-10 w-full max-w-5xl px-8 text-center pt-24">
        <TextReveal>
          <div className="overflow-hidden mb-6">
            <h1 className="reveal-line font-display text-5xl md:text-8xl font-light text-brand-ivory leading-[1.1]">
              Get in Touch
            </h1>
          </div>
        </TextReveal>
      </div>
    </section>
  );
}

function ContactInformation() {
  return (
    <div className="w-full lg:w-1/3 text-brand-charcoal">
      <FadeIn>
        <h2 className="font-display text-3xl font-light mb-12">Studio Information</h2>
      </FadeIn>
      <FadeIn delay={0.2} className="space-y-12">
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-brand-charcoal/50 mb-3">Address</h3>
          <p className="font-light leading-relaxed">
            Lumora Studio<br />
            Nyhavn 17, 3rd Floor<br />
            1051 Copenhagen K<br />
            Denmark
          </p>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-brand-charcoal/50 mb-3">Contact</h3>
          <p className="font-light leading-relaxed mb-1">+45 33 12 34 56</p>
          <p className="font-light leading-relaxed">inquiries@lumorastudio.com</p>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-brand-charcoal/50 mb-3">Working Hours</h3>
          <p className="font-light leading-relaxed mb-1">Monday - Friday: 10:00 - 18:00</p>
          <p className="font-light leading-relaxed">Saturday: By Appointment Only</p>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-brand-charcoal/50 mb-4">Social</h3>
          <div className="flex gap-6">
            <a href="#" className="font-light text-sm hover:text-brand-charcoal/60 transition-colors">Instagram</a>
            <a href="#" className="font-light text-sm hover:text-brand-charcoal/60 transition-colors">Pinterest</a>
            <a href="#" className="font-light text-sm hover:text-brand-charcoal/60 transition-colors">LinkedIn</a>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', type: '', message: '' });
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case 'name': return validateRequired(value, 'Name');
      case 'email': return validateEmail(value);
      case 'phone': return validatePhone(value);
      case 'type': return validateRequired(value, 'Inquiry Type');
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
    <div id="contact-form" className="w-full lg:w-2/3">
      <FadeIn>
         <h2 className="font-display text-3xl font-light mb-12">Send a Message</h2>
      </FadeIn>
      <div className="relative min-h-[500px]">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form 
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="space-y-12"
              noValidate
            >
              <FadeIn delay={0.3} className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative group">
                  <input 
                    type="text" id="name" placeholder=" " 
                    value={formData.name} onChange={handleChange} onBlur={handleBlur}
                    aria-invalid={errors.name ? "true" : "false"} aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      "peer w-full bg-transparent border-b px-0 py-2 focus:outline-none text-base transition-colors",
                      errors.name ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                    )} 
                  />
                  <label htmlFor="name" className={cn(
                    "absolute left-0 top-2 transition-all duration-300 peer-focus:-top-5 peer-focus:text-xs peer-valid:-top-5 peer-valid:text-xs uppercase tracking-wider",
                    errors.name ? "text-red-500/70" : "text-brand-charcoal/50"
                  )}>Full Name</label>
                  <AnimatePresence>{errors.name && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="name-error" className="absolute left-0 -bottom-6 text-xs text-red-500/80">{errors.name}</motion.span>}</AnimatePresence>
                </div>
                <div className="relative group">
                  <input 
                    type="email" id="email" placeholder=" " 
                    value={formData.email} onChange={handleChange} onBlur={handleBlur}
                    aria-invalid={errors.email ? "true" : "false"} aria-describedby={errors.email ? "email-error" : undefined}
                    className={cn(
                      "peer w-full bg-transparent border-b px-0 py-2 focus:outline-none text-base transition-colors",
                      errors.email ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                    )} 
                  />
                  <label htmlFor="email" className={cn(
                    "absolute left-0 top-2 transition-all duration-300 peer-focus:-top-5 peer-focus:text-xs peer-valid:-top-5 peer-valid:text-xs uppercase tracking-wider",
                    errors.email ? "text-red-500/70" : "text-brand-charcoal/50"
                  )}>Email Address</label>
                  <AnimatePresence>{errors.email && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="email-error" className="absolute left-0 -bottom-6 text-xs text-red-500/80">{errors.email}</motion.span>}</AnimatePresence>
                </div>
              </FadeIn>

              <FadeIn delay={0.4} className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="relative group">
                  <input 
                    type="tel" id="phone" placeholder=" " 
                    value={formData.phone} onChange={handleChange} onBlur={handleBlur}
                    aria-invalid={errors.phone ? "true" : "false"} aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={cn(
                      "peer w-full bg-transparent border-b px-0 py-2 focus:outline-none text-base transition-colors",
                      errors.phone ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                    )} 
                  />
                  <label htmlFor="phone" className={cn(
                    "absolute left-0 top-2 transition-all duration-300 peer-focus:-top-5 peer-focus:text-xs peer-[&:not(:placeholder-shown)]:-top-5 peer-[&:not(:placeholder-shown)]:text-xs uppercase tracking-wider",
                    errors.phone ? "text-red-500/70" : "text-brand-charcoal/50"
                  )}>Phone Number (Optional)</label>
                  <AnimatePresence>{errors.phone && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="phone-error" className="absolute left-0 -bottom-6 text-xs text-red-500/80">{errors.phone}</motion.span>}</AnimatePresence>
                </div>
                <div className="relative group">
                   <select 
                     id="type" 
                     value={formData.type} onChange={handleChange} onBlur={handleBlur}
                     aria-invalid={errors.type ? "true" : "false"} aria-describedby={errors.type ? "type-error" : undefined}
                     className={cn(
                       "w-full bg-transparent border-b px-0 py-2 focus:outline-none text-base transition-colors appearance-none",
                       errors.type ? "border-red-500/50 focus:border-red-500 text-red-500/70" : "border-brand-charcoal/20 focus:border-brand-charcoal text-brand-charcoal"
                     )}
                   >
                    <option value="" disabled>Select Inquiry Type</option>
                    <option value="residential">Residential Design</option>
                    <option value="commercial">Commercial Project</option>
                    <option value="press">Press & Media</option>
                    <option value="other">General Inquiry</option>
                  </select>
                  <AnimatePresence>{errors.type && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="type-error" className="absolute left-0 -bottom-6 text-xs text-red-500/80">{errors.type}</motion.span>}</AnimatePresence>
                </div>
              </FadeIn>

              <FadeIn delay={0.5} className="relative group pt-4">
                <textarea 
                  id="message" rows={5} placeholder=" " 
                  value={formData.message} onChange={handleChange} onBlur={handleBlur}
                  aria-invalid={errors.message ? "true" : "false"} aria-describedby={errors.message ? "message-error" : undefined}
                  className={cn(
                    "peer w-full bg-transparent border-b px-0 py-2 focus:outline-none text-base transition-colors resize-none",
                    errors.message ? "border-red-500/50 focus:border-red-500" : "border-brand-charcoal/20 focus:border-brand-charcoal"
                  )}
                ></textarea>
                <label htmlFor="message" className={cn(
                  "absolute left-0 top-6 transition-all duration-300 peer-focus:-top-1 peer-focus:text-xs peer-valid:-top-1 peer-valid:text-xs uppercase tracking-wider",
                  errors.message ? "text-red-500/70" : "text-brand-charcoal/50"
                )}>Your Message</label>
                <div className="absolute right-0 -bottom-6 text-xs text-brand-charcoal/30">{formData.message.length}/1000</div>
                <AnimatePresence>{errors.message && <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-5}} id="message-error" className="absolute left-0 -bottom-6 text-xs text-red-500/80">{errors.message}</motion.span>}</AnimatePresence>
              </FadeIn>
              
              <FadeIn delay={0.6} className="pt-8 flex justify-end">
                <MagneticButton isLoading={isSubmitting} type="submit" className="px-16 bg-brand-charcoal text-brand-ivory hover:bg-brand-oak border-none">
                  Send Inquiry
                </MagneticButton>
              </FadeIn>
            </motion.form>
          ) : (
              <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              role="status"
              className="absolute inset-0 flex flex-col items-center justify-center text-center bg-brand-beige p-12 border border-brand-charcoal/10"
            >
              <div className="w-16 h-16 rounded-full border border-brand-charcoal flex items-center justify-center mb-8">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h4 className="font-display text-3xl font-light mb-4">Message Sent</h4>
              <p className="text-brand-charcoal/60 font-light max-w-md mx-auto">
                Thank you for reaching out to Lumora Studio. A member of our team will review your inquiry and respond within 24-48 hours.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function VisitShowroom() {
  return (
    <section className="py-40 px-8 bg-brand-charcoal text-brand-ivory text-center">
      <FadeIn className="max-w-3xl mx-auto">
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-brand-ivory/50 mb-8">Experience Lumora</h2>
        <TextReveal>
          <div className="overflow-hidden mb-8">
            <h3 className="reveal-line font-display text-4xl md:text-6xl font-light leading-tight">
              Visit Our Copenhagen Showroom
            </h3>
          </div>
        </TextReveal>
        <FadeIn delay={0.3} className="space-y-6 text-brand-ivory/70 font-light leading-relaxed text-lg mb-12">
          <p>
            Feel the weight of solid wood, trace the natural grain of marble, and experience the unparalleled comfort of our seating collections in person.
          </p>
        </FadeIn>
        <FadeIn delay={0.6}>
           <MagneticButton onClick={() => {
             const form = document.getElementById('contact-form');
             if (form) form.scrollIntoView({ behavior: 'smooth' });
           }} className="border-brand-ivory text-brand-ivory hover:bg-brand-ivory hover:text-brand-charcoal px-12">
            Book a Visit
          </MagneticButton>
        </FadeIn>
      </FadeIn>
    </section>
  );
}
