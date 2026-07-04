/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { faqs } from '../data';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faqs" className="bg-[#1A1A1A] py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 border-l-2 border-[#8B7E66] pl-6 text-left">
          <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
            Expert Clarifications
          </span>
          <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl leading-tight">
            Frequently Asked <br />
            <span className="font-serif italic font-normal text-[#8B7E66]">Questions</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-400 max-w-2xl leading-relaxed">
            Got questions about false ceiling materials, cost parameters, or structural safety? Here are clear, helpful answers from our expert engineers.
          </p>
        </div>

        {/* Collapsible Accordion Grid */}
        <div className="mt-16 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-none bg-[#1A1A1A] border border-white/10 transition-all duration-300"
              >
                {/* Trigger Button */}
                <button
                  id={`faq-trigger-${idx}`}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left font-sans text-sm sm:text-base font-bold text-white hover:text-[#8B7E66] transition-colors cursor-pointer"
                >
                  <span className="flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-[#8B7E66] shrink-0 mt-0.5" />
                    <span className="font-serif text-sm tracking-wide">{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#8B7E66]' : ''
                    }`}
                  />
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="border-t border-white/10 p-5 font-sans text-xs sm:text-sm text-slate-300 leading-relaxed bg-white/5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Quick Help Box */}
        <div className="mt-12 text-center border-t border-white/10 pt-8">
          <span className="font-sans text-xs text-slate-400">
            Have a highly unique ceiling shape or commercial query?
          </span>
          <div className="mt-2 text-xs uppercase tracking-widest font-bold">
            <a
              href="#contact"
              className="text-[#8B7E66] hover:text-white transition-colors"
            >
              Ask our engineers directly →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
