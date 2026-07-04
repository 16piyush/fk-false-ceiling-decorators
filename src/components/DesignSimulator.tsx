/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { designTemplates } from '../data';
import { Sparkles, Layers, ListChecks, HelpCircle, ArrowRight, MessageSquare } from 'lucide-react';

export default function DesignSimulator() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeTemplate = designTemplates[selectedIdx];

  const handleWhatsAppConsult = (templateName: string) => {
    const text = encodeURIComponent(`Hello F K False Ceiling Decorators, I visited your website and am highly interested in the "${templateName}" design template. Can we get this customized for our space?`);
    window.open(`https://wa.me/918871556176?text=${text}`, '_blank');
  };

  return (
    <section id="designs" className="bg-[#FDFCFB] py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A1A]/10 scroll-mt-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 border-l-2 border-[#8B7E66] pl-6 text-left">
          <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
            Inspiring Ceiling Templates
          </span>
          <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl leading-tight">
            Choose Your Ceiling <br />
            <span className="font-serif italic font-normal text-[#8B7E66]">Architecture & Geometry</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-600 max-w-2xl leading-relaxed">
            Ceilings are more than flat planes. Click through our high-contrast architectural presets to see how geometric levels and LED paths transform room ambiance.
          </p>
        </div>

        {/* Template Layout Selector */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 items-stretch">
          {/* List selection pane */}
          <div className="lg:col-span-5 space-y-3">
            {designTemplates.map((template, idx) => (
              <button
                key={template.name}
                id={`design-btn-${idx}`}
                onClick={() => setSelectedIdx(idx)}
                className={`w-full text-left rounded-none p-5 border cursor-pointer transition-all flex items-center justify-between gap-4 ${
                  selectedIdx === idx
                    ? 'border-[#1A1A1A] bg-[#1A1A1A]/5 ring-1 ring-[#1A1A1A]'
                    : 'border-[#1A1A1A]/10 bg-white hover:bg-slate-50'
                }`}
              >
                <div>
                  <h4 className={`font-serif text-base font-bold ${selectedIdx === idx ? 'text-[#8B7E66]' : 'text-slate-800'}`}>
                    {template.name}
                  </h4>
                  <span className="mt-1 block font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                    Complexity: {template.complexity}
                  </span>
                </div>
                <div className={`rounded-none p-2 border ${selectedIdx === idx ? 'bg-[#1A1A1A] text-white border-black' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                  <Layers className="h-4 w-4" />
                </div>
              </button>
            ))}
          </div>

          {/* Interactive display card */}
          <div className="lg:col-span-7 rounded-none border border-[#1A1A1A] bg-[#FDFCFB] p-6 sm:p-8 hover:shadow-[6px_6px_0px_0px_#8B7E66] transition-all duration-300 flex flex-col justify-between">
            <div>
              {/* Graphic/Visual Representation Box */}
              <div className="relative aspect-16/9 rounded-none bg-[#1A1A1A] overflow-hidden flex flex-col justify-center items-center text-center p-6 border border-[#1A1A1A]">
                <div className="absolute inset-0 bg-radial-gradient from-slate-800/20 via-slate-950 to-[#1A1A1A]" />
                
                {/* Simulated Ceiling Outlines */}
                {selectedIdx === 0 && (
                  <motion.div
                    key="circle-glow"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 w-40 h-40 rounded-full border-2 border-dashed border-[#8B7E66]/60 flex items-center justify-center"
                    style={{ boxShadow: '0 0 50px rgba(139, 126, 102, 0.2), inset 0 0 50px rgba(139, 126, 102, 0.2)' }}
                  >
                    <div className="w-20 h-20 rounded-full bg-white/5 border border-white/20 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-[#8B7E66] animate-pulse" />
                    </div>
                  </motion.div>
                )}

                {selectedIdx === 1 && (
                  <motion.div
                    key="double-step"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 w-full max-w-xs space-y-3"
                  >
                    <div className="border-2 border-[#8B7E66]/40 rounded-none p-3 bg-[#1A1A1A]/80">
                      <div className="border border-dashed border-white/20 rounded-none p-5 bg-[#1A1A1A]">
                        <span className="font-mono text-[9px] text-[#8B7E66] uppercase tracking-widest font-bold">Double Step Border</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {selectedIdx === 2 && (
                  <motion.div
                    key="wood-rafter"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 w-full max-w-xs flex gap-3 justify-center"
                  >
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="w-5 h-32 bg-[#8B7E66]/20 border border-[#8B7E66]/40 rounded-none flex items-end justify-center py-2">
                        <div className="w-0.5 h-24 bg-[#8B7E66]/40 rounded-none animate-pulse" />
                      </div>
                    ))}
                  </motion.div>
                )}

                {selectedIdx === 3 && (
                  <motion.div
                    key="perimeter-slim"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 w-full h-full max-w-xs border-4 border-[#8B7E66]/30 rounded-none flex justify-center items-center"
                    style={{ boxShadow: 'inset 0 0 40px rgba(139, 126, 102, 0.15)' }}
                  >
                    <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">Floating Rim Light</span>
                  </motion.div>
                )}

                <span className="absolute bottom-4 right-4 font-mono text-[9px] text-slate-400 bg-[#1A1A1A]/95 px-2.5 py-1 rounded-none border border-white/10">
                  Interactive Simulation Layout
                </span>
              </div>

              {/* Specs text */}
              <div className="mt-6">
                <span className="rounded-none bg-[#8B7E66]/10 border border-[#8B7E66]/30 px-3 py-1 font-sans text-xs uppercase tracking-wider font-bold text-[#8B7E66]">
                  {activeTemplate.complexity} Setup
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-[#1A1A1A]">
                  {activeTemplate.name}
                </h3>
                <p className="mt-2 font-sans text-xs leading-relaxed text-slate-600">
                  {activeTemplate.description}
                </p>

                {/* Bullets */}
                <div className="mt-6 grid gap-4 border-t border-[#1A1A1A]/10 pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2">
                    <ListChecks className="h-5 w-5 text-[#8B7E66] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider font-bold text-[#1A1A1A]">Lighting Integration</span>
                      <p className="text-xs text-slate-500 mt-0.5">{activeTemplate.lights}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <HelpCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs uppercase tracking-wider font-bold text-[#1A1A1A]">Design Feasibility</span>
                      <p className="text-xs text-slate-500 mt-0.5">Custom tailorable for standard 100+ sqft rooms.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <div className="mt-8 border-t border-[#1A1A1A]/10 pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <span className="text-[11px] text-slate-500 italic font-semibold">Includes physical wood-grain and panel samples.</span>
              <button
                onClick={() => handleWhatsAppConsult(activeTemplate.name)}
                className="flex items-center justify-center gap-2 rounded-none bg-[#1A1A1A] hover:bg-[#8B7E66] py-3.5 px-6 font-sans text-xs uppercase tracking-widest font-bold text-white transition-all cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-[#8B7E66]" />
                <span>Enquire Preset</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
