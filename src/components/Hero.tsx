/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Calculator, CheckCircle2, ChevronRight, Star } from 'lucide-react';

import luxuryGypsum from '../assets/images/luxury_gypsum_ceiling_1783013145776.jpg';
import bedroomPop from '../assets/images/bedroom_pop_ceiling_1783013159977.jpg';
import officeGrid from '../assets/images/office_grid_ceiling_1783013175374.jpg';

const HERO_IMAGES = [
  {
    src: luxuryGypsum,
    title: 'Luxury Gypsum Ceilings',
    tag: 'Seamless Elegance'
  },
  {
    src: bedroomPop,
    title: 'Exquisite POP Ceiling Shapes',
    tag: 'Hand-Crafted Masterpieces'
  },
  {
    src: officeGrid,
    title: 'Acoustic Modular Grid Panels',
    tag: 'Corporate & Quiet'
  }
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello F K False Ceiling Decorators, I saw your premium false ceiling designs on your website and would like a quote. Please coordinate with me.');
    window.open(`https://wa.me/918871556176?text=${text}`, '_blank');
  };

  const scrollToQuote = () => {
    const target = document.getElementById('calculator');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-[#1A1A1A]">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 0.35, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_IMAGES[currentIndex].src})` }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-[#1A1A1A]/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl border-l border-[#8B7E66] pl-6 md:pl-10">
          {/* Subheader / Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]"
          >
            <span className="h-px w-6 bg-[#8B7E66]" />
            <span>F K False Ceiling Decorators</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.15]"
          >
            Transform Your Space with <br />
            <span className="font-serif italic font-normal text-[#8B7E66]">
              Premium False Ceilings
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 font-sans text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg max-w-2xl opacity-90"
          >
            We specialize in Gypsum, POP, PVC, Modular False Ceilings, Office Ceilings, Home Interiors & Decorative Ceiling Designs. Premium false ceiling & interior solutions for homes, offices & commercial spaces.
          </motion.p>

          {/* Features Checkbox Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-wider font-semibold text-slate-300"
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#8B7E66]" />
              <span>Free Site Consultations</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#8B7E66]" />
              <span>Guaranteed On-Time</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#8B7E66]" />
              <span>Premium Brand Materials</span>
            </div>
          </motion.div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button
              id="hero-quote-btn"
              onClick={scrollToQuote}
              className="flex items-center justify-center gap-2 rounded-none bg-[#8B7E66] px-8 py-4 font-sans text-xs uppercase tracking-widest font-bold text-white transition-all hover:bg-[#A79A81] cursor-pointer"
            >
              <Calculator className="h-4 w-4" />
              <span>Get Free Quote</span>
            </button>

            <button
              id="hero-whatsapp-btn"
              onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 rounded-none border border-white/20 bg-transparent px-8 py-4 font-sans text-xs uppercase tracking-widest font-bold text-white transition-all hover:bg-white/10 cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-[#8B7E66]" />
              <span>WhatsApp Now</span>
              <ChevronRight className="h-4 w-4 text-white/40" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Slide Index Dots */}
      <div className="absolute bottom-10 right-10 z-20 hidden items-center gap-4 sm:flex">
        {HERO_IMAGES.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className="group relative flex flex-col items-end cursor-pointer"
          >
            <span className={`mb-1 text-[10px] font-mono font-bold tracking-wider transition-colors ${
              currentIndex === idx ? 'text-[#8B7E66]' : 'text-slate-500 group-hover:text-white'
            }`}>
              0{idx + 1}
            </span>
            <div
              className={`h-[2px] transition-all duration-300 ${
                currentIndex === idx ? 'w-10 bg-[#8B7E66]' : 'w-4 bg-slate-700 group-hover:bg-slate-500'
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
