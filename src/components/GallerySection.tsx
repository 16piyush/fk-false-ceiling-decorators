/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioItems } from '../data';
import { PortfolioItem } from '../types';
import { CheckCircle, X, Maximize2, Tag, ArrowRight } from 'lucide-react';

const CATEGORIES = ['All', 'Gypsum', 'POP', 'PVC', 'Grid'];

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredItems = portfolioItems.filter(item => {
    if (activeCategory === 'All') return true;
    return item.category.toLowerCase() === activeCategory.toLowerCase();
  });

  return (
    <section id="gallery" className="bg-[#1A1A1A] py-24 px-4 sm:px-6 lg:px-8 scroll-mt-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 border-l-2 border-[#8B7E66] pl-6 text-left">
          <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
            Real Completed Projects
          </span>
          <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-tight">
            Our False Ceiling <br />
            <span className="font-serif italic font-normal text-[#8B7E66]">Portfolio & Gallery</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-400 max-w-2xl leading-relaxed">
            Explore authentic images of our high-quality handiwork installed across fine residential houses, corporate offices, and contemporary retail outlets.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-12 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-none px-6 py-2.5 font-sans text-xs uppercase tracking-widest font-bold transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-[#8B7E66] text-white border-[#8B7E66]'
                  : 'bg-transparent text-slate-300 border-white/20 hover:border-white'
              }`}
            >
              {cat} Ceiling
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-none bg-[#1A1A1A] border border-white/10"
              >
                {/* Image Container */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90" />
                </div>

                {/* Floating Category Badge */}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-none bg-[#1A1A1A] border border-white/10 px-2.5 py-1 font-sans text-[9px] uppercase tracking-wider font-bold text-[#8B7E66]">
                  <Tag className="h-3 w-3" />
                  <span>{item.category}</span>
                </span>

                {/* View/Zoom Hover trigger */}
                <button
                  id={`gallery-zoom-${item.id}`}
                  onClick={() => setLightboxItem(item)}
                  className="absolute top-4 right-4 rounded-none bg-[#8B7E66] p-2 text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow cursor-pointer border border-white/10"
                  title="Zoom Image"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>

                {/* Info Overlay Panel */}
                <div className="absolute bottom-0 inset-x-0 p-5 font-sans bg-gradient-to-t from-black/80 to-transparent">
                  <h4 className="text-base font-serif font-bold text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-300 leading-normal line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Free Consultation CTA */}
        <div className="mt-16 text-center border-t border-white/10 pt-8">
          <span className="font-sans text-xs text-slate-400">
            Loving these designs? Bring them to life in your home.
          </span>
          <div className="mt-3">
            <a
              href="#calculator"
              className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-widest font-bold text-[#8B7E66] hover:text-white transition-colors"
            >
              <span>Estimate prices for similar work</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md">
            {/* Click backdrop to exit */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setLightboxItem(null)} />

            {/* Close Button */}
            <button
              id="close-lightbox"
              onClick={() => setLightboxItem(null)}
              className="absolute top-6 right-6 rounded-none bg-[#1A1A1A] border border-white/20 p-2 text-white hover:bg-[#8B7E66] transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Image display */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative z-10 max-w-4xl w-full text-center"
            >
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[70vh] rounded-none object-contain shadow-2xl border border-white/20"
              />
              <div className="mt-6 text-center max-w-2xl mx-auto">
                <span className="inline-block rounded-none bg-[#8B7E66] px-3 py-1 font-sans text-[9px] uppercase tracking-wider font-bold text-white">
                  {lightboxItem.category} Material Style
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-white">
                  {lightboxItem.title}
                </h3>
                <p className="mt-2 font-sans text-xs text-slate-300">
                  {lightboxItem.description}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
