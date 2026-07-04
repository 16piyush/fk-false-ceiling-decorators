/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare, ShieldCheck, MapPin, ArrowUp, Calendar } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="site-footer" className="bg-[#1A1A1A] text-slate-400 border-t border-white/10 font-sans">
      {/* Top Footer Banner Info */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-12">
        
        {/* Branding summary */}
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-none bg-[#8B7E66] text-white font-serif font-black text-lg">
              FK
            </div>
            <div>
              <span className="block font-serif font-bold text-white tracking-wide">F K False Ceiling</span>
              <span className="block text-[9px] uppercase tracking-[0.2em] text-[#A79A81] font-medium">Decorators & Interiors</span>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Premium false ceiling decorators offering top-tier Gypsum, POP, PVC, and Modular Grid solutions for homes, modern corporate offices, and commercial arenas across the region.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-[#8B7E66]" />
            <span>5-Year Structural Integrity Warranty</span>
          </div>
        </div>

        {/* Shortcuts Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs uppercase tracking-widest font-bold text-white border-b border-white/10 pb-2">Quick Navigation</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#services" className="hover:text-[#8B7E66] transition-colors">Services Specs</a></li>
            <li><a href="#calculator" className="hover:text-[#8B7E66] transition-colors">Cost Estimation Slider</a></li>
            <li><a href="#designs" className="hover:text-[#8B7E66] transition-colors">Ceiling Architectures</a></li>
            <li><a href="#gallery" className="hover:text-[#8B7E66] transition-colors">Our Project Portfolio</a></li>
            <li><a href="#about" className="hover:text-[#8B7E66] transition-colors">About Our Crews</a></li>
          </ul>
        </div>

        {/* Services Badges */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-xs uppercase tracking-widest font-bold text-white border-b border-white/10 pb-2">Core Offerings</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li>Gypsum Ceilings</li>
            <li>POP Board Designs</li>
            <li>PVC Waterproof Paneling</li>
            <li>Modular Grid Tiles</li>
            <li>Integrated LED Profile Lights</li>
          </ul>
        </div>

        {/* Call-to-action coordinate card */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-xs uppercase tracking-widest font-bold text-white border-b border-white/10 pb-2">Business Location</h4>
          <div className="space-y-3 text-xs leading-normal">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-[#8B7E66] shrink-0 mt-0.5" />
              <span>F K False Ceiling Decorators, serving homes, offices & commercial spaces.</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#8B7E66] shrink-0" />
              <a href="tel:+918871556176" className="text-white hover:text-[#8B7E66] transition-colors font-bold">
                +91 88715 56176
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-emerald-500 shrink-0" />
              <a href="https://wa.me/918871556176" target="_blank" className="text-white hover:text-emerald-400 transition-colors font-bold">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Deep copyright sub-panel */}
      <div className="border-t border-white/10 bg-black/20 py-6 px-4">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 text-center sm:text-left">
            &copy; {new Date().getFullYear()} F K False Ceiling Decorators. All rights reserved. Built with Certified Premium Standards.
          </p>
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1 bg-transparent border border-white/10 px-4 py-2 rounded-none text-slate-300 hover:text-white hover:bg-[#8B7E66] cursor-pointer transition-colors"
          >
            <span>Scroll to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
