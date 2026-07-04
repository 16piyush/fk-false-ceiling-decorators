/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { services } from '../data';
import { CeilingService } from '../types';
import { Check, Info, X, Flame, ShieldAlert, Sparkles, MessageSquare } from 'lucide-react';

export default function Services() {
  const [selectedService, setSelectedService] = useState<CeilingService | null>(null);

  const handleWhatsAppInquiry = (serviceTitle: string) => {
    const text = encodeURIComponent(`Hello F K False Ceiling Decorators, I'm interested in your "${serviceTitle}" service. Can we discuss materials, availability, and get a rough quote?`);
    window.open(`https://wa.me/918871556176?text=${text}`, '_blank');
  };

  return (
    <section id="services" className="bg-[#FDFCFB] py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A1A]/10 scroll-mt-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 border-l-2 border-[#8B7E66] pl-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
            Our Expertise & Craftsmanship
          </span>
          <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl leading-tight">
            Premium Ceiling & <br />
            <span className="font-serif italic font-normal text-[#8B7E66]">Interior Services</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-600 sm:text-base max-w-2xl leading-relaxed">
            We deliver state-of-the-art architectures using pristine materials. Select a ceiling type below to explore detailed specifications, materials, and pricing.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -4 }}
              className="group flex flex-col overflow-hidden rounded-none border border-[#1A1A1A] bg-[#FDFCFB] hover:shadow-[4px_4px_0px_0px_#8B7E66] transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative aspect-4/3 overflow-hidden bg-slate-100 border-b border-[#1A1A1A]">
                <img
                  src={service.image}
                  alt={service.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 rounded-none bg-[#1A1A1A] px-3 py-1 font-sans text-xs uppercase tracking-widest font-bold text-white">
                  ₹{service.avgPricePerSqFt}/sq.ft
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-bold text-[#1A1A1A] group-hover:text-[#8B7E66] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 font-sans text-xs leading-relaxed text-slate-600 flex-1">
                  {service.description}
                </p>

                {/* Key features checklist */}
                <ul className="mt-4 space-y-2 border-t border-[#1A1A1A]/10 pt-4">
                  {service.features.slice(0, 2).map((feat, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                      <span className="h-1.5 w-1.5 bg-[#8B7E66] shrink-0 mt-1.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive buttons */}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#1A1A1A]/10 pt-4">
                  <span className="font-sans text-[10px] uppercase tracking-wider font-bold text-slate-500">
                    Durability: <span className="text-[#1A1A1A]">{service.durability}</span>
                  </span>
                  <button
                    id={`service-more-${service.id}`}
                    onClick={() => setSelectedService(service)}
                    className="flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-wider font-bold text-[#8B7E66] hover:text-[#1A1A1A] cursor-pointer transition-colors"
                  >
                    <Info className="h-3.5 w-3.5" />
                    <span>Specifications</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative renovations note */}
        <div className="mt-16 rounded-none bg-[#1A1A1A] p-8 text-white md:flex md:items-center md:justify-between md:gap-6 border-l-4 border-[#8B7E66]">
          <div className="flex items-center gap-4">
            <div className="rounded-none bg-[#8B7E66]/10 p-3.5 text-[#8B7E66] border border-[#8B7E66]/30">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold">Need LED Lighting & Complete Interior Renovations?</h4>
              <p className="mt-1 font-sans text-xs text-slate-300">
                We design custom LED strip slots, premium profiles, and structural dividers to match your space aesthetics.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleWhatsAppInquiry('Complete Ceiling + LED Lighting Renovations')}
            className="mt-6 w-full md:mt-0 md:w-auto shrink-0 flex items-center justify-center gap-2 rounded-none bg-[#8B7E66] px-6 py-3 font-sans text-xs uppercase tracking-widest font-bold text-white hover:bg-[#A79A81] cursor-pointer transition-all"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Consult Design Team</span>
          </button>
        </div>
      </div>

      {/* Service Specifications Modal/Overlay */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-[#1A1A1A]/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative z-10 w-full max-w-2xl overflow-hidden rounded-none border border-[#1A1A1A] bg-[#FDFCFB] shadow-2xl"
            >
              {/* Header Image */}
              <div className="relative h-48 bg-[#1A1A1A] border-b border-[#1A1A1A]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FDFCFB] via-transparent to-transparent" />
                <button
                  id="close-spec-modal"
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 rounded-none bg-[#1A1A1A]/80 p-2 text-white hover:bg-[#8B7E66] transition-colors cursor-pointer border border-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="rounded-none bg-[#8B7E66] px-2.5 py-1 font-sans text-[9px] uppercase tracking-wider font-bold text-white">
                    Detailed Spec Sheet
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-black text-[#1A1A1A] sm:text-3xl">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Modal Contents */}
              <div className="max-h-[60vh] overflow-y-auto p-6 font-sans">
                {/* Meta info tags */}
                <div className="grid grid-cols-3 gap-3 rounded-none bg-[#1A1A1A]/5 p-4 text-center border border-[#1A1A1A]/10">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Est. Cost</span>
                    <span className="text-sm font-bold text-[#8B7E66]">₹{selectedService.avgPricePerSqFt}/sq.ft</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Durability</span>
                    <span className="text-sm font-bold text-[#1A1A1A]">{selectedService.durability}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold">Best Suit</span>
                    <span className="text-sm font-bold text-[#1A1A1A] truncate block px-1" title={selectedService.bestFor}>
                      {selectedService.bestFor.split(',')[0]}
                    </span>
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="mt-6">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] border-b border-[#1A1A1A]/10 pb-2">Key Advantages</h4>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {selectedService.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <span className="h-1.5 w-1.5 bg-[#8B7E66] shrink-0 mt-1.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Materials Used */}
                <div className="mt-6 border-t border-[#1A1A1A]/10 pt-5">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-[#1A1A1A] flex items-center gap-1.5 pb-2">
                    <Flame className="h-4 w-4 text-[#8B7E66]" />
                    <span>Raw Materials & Components We Use</span>
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedService.materials.map((mat, i) => (
                      <span key={i} className="rounded-none bg-[#1A1A1A]/5 border border-[#1A1A1A]/10 px-3 py-1 text-xs font-semibold text-slate-700">
                        {mat}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-[10px] text-slate-400 italic">
                    *We never cut corners. We only use premium high-gauge framing studs and authentic gypsum/POP binders.
                  </p>
                </div>

                {/* Specific details */}
                <div className="mt-6 border-t border-[#1A1A1A]/10 pt-5 space-y-3">
                  <div className="flex items-start gap-2">
                    <ShieldAlert className="h-4.5 w-4.5 text-[#8B7E66] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider font-bold text-[#1A1A1A]">Ideal Application Locations</span>
                      <p className="text-xs text-slate-600 mt-0.5">{selectedService.bestFor}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between border-t border-[#1A1A1A]/10 bg-[#1A1A1A]/5 p-4">
                <span className="text-[11px] text-slate-500 font-semibold italic">Includes professional installation.</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="rounded-none px-4 py-2 text-xs uppercase tracking-wider font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      handleWhatsAppInquiry(selectedService.title);
                      setSelectedService(null);
                    }}
                    className="flex items-center gap-1.5 rounded-none bg-[#1A1A1A] px-5 py-2.5 text-xs uppercase tracking-widest font-bold text-white hover:bg-[#8B7E66] cursor-pointer shadow transition-colors"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#8B7E66]" />
                    <span>Enquire</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
