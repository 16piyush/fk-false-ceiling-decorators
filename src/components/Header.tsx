/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Phone, MessageSquare, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  const handleCall = () => {
    window.location.href = 'tel:+918871556176';
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hello F K False Ceiling Decorators, I visited your website and would like to schedule a Free Site Visit / consultation.');
    window.open(`https://wa.me/918871556176?text=${text}`, '_blank');
  };

  return (
    <header id="site-header" className="sticky top-0 z-50 w-full border-b border-[#1A1A1A] bg-[#FDFCFB]/95 backdrop-blur-md">
      {/* Top Banner Contact Information */}
      <div id="top-contact-banner" className="bg-[#1A1A1A] text-[#FDFCFB] py-2 px-4 text-[11px] font-sans tracking-wider border-b border-black/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-[#8B7E66]" />
              <span>Mon - Sun: 8:00 AM - 10:00 PM</span>
            </span>
            <span className="hidden items-center gap-1.5 text-slate-300 md:flex">
              <ShieldCheck className="h-3.5 w-3.5 text-[#8B7E66]" />
              <span>Certified Saint-Gobain Materials</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="opacity-80">Direct Hotline:</span>
            <a href="tel:+918871556176" className="font-bold text-[#8B7E66] hover:text-[#A79A81] transition-colors">
              +91 88715 56176
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div id="main-navigation-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-end justify-between pb-4">
          {/* Brand Logo & Name */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-serif font-black tracking-tighter italic text-[#1A1A1A]">
              F K
            </span>
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-black text-[#8B7E66]">
              False Ceiling Decorators
            </span>
          </div>

          {/* Nav Links - Desktop */}
          <nav className="hidden items-center gap-8 font-sans text-[11px] uppercase tracking-[0.18em] font-bold text-[#1A1A1A] md:flex">
            <a href="#services" className="hover:text-[#8B7E66] transition-colors">Services</a>
            <a href="#calculator" className="hover:text-[#8B7E66] transition-colors">Cost Estimator</a>
            <a href="#designs" className="hover:text-[#8B7E66] transition-colors">Design Guides</a>
            <a href="#gallery" className="hover:text-[#8B7E66] transition-colors">Our Projects</a>
            <a href="#about" className="hover:text-[#8B7E66] transition-colors">About</a>
            <a href="#contact" className="hover:text-[#8B7E66] transition-colors">Contact</a>
          </nav>

          {/* Quick Connect CTA */}
          <div className="flex items-center gap-2">
            <motion.button
              id="header-call-btn"
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
              onClick={handleCall}
              className="flex h-10 items-center justify-center gap-1.5 rounded-none border border-black bg-transparent px-4 font-sans text-xs uppercase tracking-widest font-bold text-[#1A1A1A] hover:bg-black/5 active:bg-black/10 transition-all cursor-pointer"
            >
              <Phone className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Call</span>
            </motion.button>

            <motion.button
              id="header-whatsapp-btn"
              whileHover={{ y: -1 }}
              whileTap={{ y: 0 }}
              onClick={handleWhatsApp}
              className="flex h-10 items-center justify-center gap-1.5 rounded-none bg-[#1A1A1A] px-4 font-sans text-xs uppercase tracking-widest font-bold text-white hover:bg-[#8B7E66] transition-all cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5 text-[#8B7E66]" />
              <span>WhatsApp</span>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}
