/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Calculator, Ruler, Lightbulb, Shield, HelpCircle, MessageSquare, ArrowRight, ClipboardCheck } from 'lucide-react';
import { services } from '../data';

export default function CostCalculator() {
  // Calculator States
  const [selectedCeilingId, setSelectedCeilingId] = useState('gypsum');
  const [width, setWidth] = useState(12);
  const [length, setLength] = useState(10);
  const [lightCount, setLightCount] = useState(6);
  const [hasCove, setHasCove] = useState(true);
  const [hasProfile, setHasProfile] = useState(false);
  const [qualityTier, setQualityTier] = useState<'standard' | 'premium' | 'ultra'>('premium');

  const selectedCeiling = useMemo(() => {
    return services.find(s => s.id === selectedCeilingId) || services[0];
  }, [selectedCeilingId]);

  const calculatedArea = useMemo(() => {
    return width * length;
  }, [width, length]);

  const estimation = useMemo(() => {
    // Basic price calculation
    const baseRate = selectedCeiling.avgPricePerSqFt;
    let materialMultiplier = 1;

    if (qualityTier === 'standard') materialMultiplier = 0.85;
    if (qualityTier === 'ultra') materialMultiplier = 1.35;

    // Ceiling base cost
    const ceilingBase = calculatedArea * baseRate * materialMultiplier;

    // Electrical + LED cost
    const spotPrice = 180; // per downlight spot cutout + wiring
    const lightCost = lightCount * spotPrice;

    // Cove lighting channels (approximated perimeter)
    const perimeter = 2 * (width + length);
    const coveCost = hasCove ? perimeter * 120 : 0; // ₹120 per linear ft for LED strip + profile mounting channel
    const profileCost = hasProfile ? perimeter * 180 : 0; // ₹180 per linear ft for linear led tracks

    const baseLabourFee = calculatedArea * 25; // ₹25 per sqft labour premium

    const subtotalMin = (ceilingBase + lightCost + coveCost + profileCost + baseLabourFee) * 0.95;
    const subtotalMax = (ceilingBase + lightCost + coveCost + profileCost + baseLabourFee) * 1.15;

    return {
      min: Math.round(subtotalMin),
      max: Math.round(subtotalMax),
      ceilingBase: Math.round(ceilingBase),
      lights: Math.round(lightCost + coveCost + profileCost),
      labour: Math.round(baseLabourFee)
    };
  }, [selectedCeiling, calculatedArea, lightCount, hasCove, hasProfile, qualityTier, width, length]);

  const handleShareOnWhatsApp = () => {
    const message = `Hello F K False Ceiling Decorators,\n\nI just calculated a rough false ceiling estimate on your website. Here are my room requirements:\n\n` +
      `- Ceiling Material: *${selectedCeiling.title}*\n` +
      `- Room Dimensions: *${width} ft x ${length} ft* (${calculatedArea} sq.ft)\n` +
      `- Material Quality Tier: *${qualityTier.toUpperCase()}*\n` +
      `- Downlights Spots: *${lightCount} lights*\n` +
      `- Concealed Cove Light: *${hasCove ? 'Yes' : 'No'}*\n` +
      `- Profile Channels: *${hasProfile ? 'Yes' : 'No'}*\n\n` +
      `*Estimated Cost Range:* ₹${estimation.min.toLocaleString('en-IN')} - ₹${estimation.max.toLocaleString('en-IN')}\n\n` +
      `I would like to verify this with a Free Site Visit and final physical measurement. Let me know when you can visit.`;

    window.open(`https://wa.me/918871556176?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="calculator" className="bg-[#FDFCFB] py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A1A]/10 scroll-mt-10">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 border-l-2 border-[#8B7E66] pl-6">
          <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
            Transparent Pricing Tool
          </span>
          <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl leading-tight">
            Instant False Ceiling <br />
            <span className="font-serif italic font-normal text-[#8B7E66]">Cost Estimator</span>
          </h2>
          <p className="mt-4 font-sans text-sm text-slate-600 sm:text-base max-w-2xl leading-relaxed">
            Avoid hidden surprises. Adjust the sliders below to calculate custom estimates for your room size, lighting choices, and material preferences in real-time.
          </p>
        </div>

        {/* Calculator Widget */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8 rounded-none border border-[#1A1A1A] bg-[#FDFCFB] p-6 sm:p-8 hover:shadow-[6px_6px_0px_0px_#8B7E66] transition-all duration-300">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2 pb-2 border-b border-[#1A1A1A]/10">
              <Calculator className="h-5 w-5 text-[#8B7E66]" />
              <span>Step 1: Customize Your Preferences</span>
            </h3>

            {/* Ceiling Type Radio Pills */}
            <div className="space-y-3">
              <label className="block text-[10px] uppercase tracking-widest font-black text-slate-500">
                1. Select Material Type
              </label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {services.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedCeilingId(item.id)}
                    className={`flex flex-col items-start rounded-none p-3.5 text-left border cursor-pointer transition-all ${
                      selectedCeilingId === item.id
                        ? 'border-[#1A1A1A] bg-[#1A1A1A]/5 text-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                        : 'border-[#1A1A1A]/10 bg-white text-slate-700 hover:border-[#1A1A1A]'
                    }`}
                  >
                    <span className="font-sans text-xs font-bold">{item.title.split(' ')[0]} Ceiling</span>
                    <span className="mt-1 font-mono text-[10px] text-[#8B7E66] font-semibold">
                      ₹{item.avgPricePerSqFt}/sq.ft
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Area Dimensions Grid */}
            <div className="space-y-4 border-t border-[#1A1A1A]/10 pt-6">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase tracking-widest font-black text-slate-500 flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-[#8B7E66]" />
                  <span>2. Room Dimensions (Feet)</span>
                </label>
                <span className="rounded-none bg-[#1A1A1A] px-3 py-1 font-mono text-xs font-bold text-white">
                  {calculatedArea} sq.ft
                </span>
              </div>

              <div className="space-y-6">
                {/* Width Slider */}
                <div>
                  <div className="flex justify-between text-xs text-slate-600 font-bold">
                    <span>Room Width</span>
                    <span className="text-[#8B7E66]">{width} ft</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="40"
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="mt-2 w-full accent-[#8B7E66] cursor-pointer h-[3px] bg-[#1A1A1A]/10 rounded-none appearance-none"
                  />
                </div>

                {/* Length Slider */}
                <div>
                  <div className="flex justify-between text-xs text-slate-600 font-bold">
                    <span>Room Length</span>
                    <span className="text-[#8B7E66]">{length} ft</span>
                  </div>
                  <input
                    type="range"
                    min="6"
                    max="40"
                    value={length}
                    onChange={(e) => setLength(Number(e.target.value))}
                    className="mt-2 w-full accent-[#8B7E66] cursor-pointer h-[3px] bg-[#1A1A1A]/10 rounded-none appearance-none"
                  />
                </div>
              </div>
            </div>

            {/* Lighting Selection */}
            <div className="space-y-4 border-t border-[#1A1A1A]/10 pt-6">
              <div className="flex items-center justify-between">
                <label className="text-[10px] uppercase tracking-widest font-black text-slate-500 flex items-center gap-1.5">
                  <Lightbulb className="h-4 w-4 text-[#8B7E66]" />
                  <span>3. Lighting Cutouts & Fixtures</span>
                </label>
                <span className="font-mono text-xs font-bold text-[#8B7E66]">
                  {lightCount} Downlights
                </span>
              </div>

              <div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  value={lightCount}
                  onChange={(e) => setLightCount(Number(e.target.value))}
                  className="w-full accent-[#8B7E66] cursor-pointer h-[3px] bg-[#1A1A1A]/10 rounded-none appearance-none"
                />
              </div>

              {/* Lighting Toggles */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <label className="flex items-center gap-3 rounded-none border border-[#1A1A1A]/20 bg-white p-4 cursor-pointer select-none hover:border-[#1A1A1A] transition-colors">
                  <input
                    type="checkbox"
                    checked={hasCove}
                    onChange={(e) => setHasCove(e.target.checked)}
                    className="h-4 w-4 accent-[#1A1A1A]"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#1A1A1A]">Cove Strip Light</span>
                    <span className="block text-[10px] text-slate-400">Ambient Glow</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 rounded-none border border-[#1A1A1A]/20 bg-white p-4 cursor-pointer select-none hover:border-[#1A1A1A] transition-colors">
                  <input
                    type="checkbox"
                    checked={hasProfile}
                    onChange={(e) => setHasProfile(e.target.checked)}
                    className="h-4 w-4 accent-[#1A1A1A]"
                  />
                  <div>
                    <span className="block text-xs font-bold text-[#1A1A1A]">Linear Profile Light</span>
                    <span className="block text-[10px] text-slate-400">Architectural Lines</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Quality Framing Tier selection */}
            <div className="space-y-3 border-t border-[#1A1A1A]/10 pt-6">
              <label className="block text-[10px] uppercase tracking-widest font-black text-slate-500">
                4. Material Framing Grade
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['standard', 'premium', 'ultra'] as const).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setQualityTier(tier)}
                    className={`rounded-none py-3 text-center font-sans text-xs uppercase tracking-wider font-bold border transition-all cursor-pointer ${
                      qualityTier === tier
                        ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                        : 'border-[#1A1A1A]/10 bg-white text-slate-600 hover:border-[#1A1A1A]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 leading-normal mt-1">
                {qualityTier === 'standard' && 'Standard grade light-channels. Affordable, light structures.'}
                {qualityTier === 'premium' && 'Recommended. Heavily hot-dip galvanized structural channels (rust-resistant).'}
                {qualityTier === 'ultra' && 'Sound dampening acoustic mineral additions or detailed multi-level POP layers.'}
              </p>
            </div>
          </div>

          {/* Result Estimate Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="overflow-hidden rounded-none border-2 border-[#1A1A1A] bg-[#1A1A1A] text-white shadow-lg">
              {/* Header */}
              <div className="bg-[#8B7E66] px-6 py-5 text-white border-b border-[#1A1A1A]">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="h-5 w-5 text-white" />
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em]">
                    Your Estimate
                  </span>
                </div>
                <h4 className="mt-1.5 font-serif text-xl font-bold leading-tight">
                  {selectedCeiling.title}
                </h4>
              </div>

              {/* Estimate Details */}
              <div className="p-6 sm:p-8 space-y-6">
                {/* Massive Price display */}
                <div className="text-center">
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-[#A79A81] font-bold">
                    Rough Cost Range (INR)
                  </span>
                  <div className="mt-2 font-serif text-3xl font-black text-white">
                    ₹{estimation.min.toLocaleString('en-IN')} - ₹{estimation.max.toLocaleString('en-IN')}
                  </div>
                  <span className="mt-2.5 block text-xs text-slate-300 leading-normal">
                    Includes premium framing, electrical cutouts, finishing & installation labour.
                  </span>
                </div>

                {/* Breakdown Progress Bars */}
                <div className="space-y-4 border-t border-[#FDFCFB]/10 pt-5 text-sm">
                  {/* Item 1 */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-semibold">
                      <span>Ceiling Plasterboard & Framing</span>
                      <span className="font-mono text-white">₹{estimation.ceilingBase.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-slate-800 rounded-none overflow-hidden">
                      <div className="h-full bg-[#8B7E66]" style={{ width: '65%' }} />
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-semibold">
                      <span>Lighting, Wiring & Fixture Slots</span>
                      <span className="font-mono text-white">₹{estimation.lights.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-slate-800 rounded-none overflow-hidden">
                      <div className="h-full bg-white/40" style={{ width: '25%' }} />
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div>
                    <div className="flex justify-between text-xs text-slate-300 font-semibold">
                      <span>Professional Installation Labour</span>
                      <span className="font-mono text-white">₹{estimation.labour.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-slate-800 rounded-none overflow-hidden">
                      <div className="h-full bg-white/20" style={{ width: '15%' }} />
                    </div>
                  </div>
                </div>

                {/* Trust Seal */}
                <div className="rounded-none bg-[#FDFCFB]/5 p-4 border border-[#FDFCFB]/10 flex gap-3 text-xs leading-normal">
                  <Shield className="h-5 w-5 text-[#8B7E66] shrink-0" />
                  <div>
                    <span className="block font-bold text-slate-200">Free Physical Verification Visit</span>
                    <p className="text-slate-400 mt-0.5">
                      Actual site conditions may vary estimates. We provide free site measurement visits across the region to audit and lock details.
                    </p>
                  </div>
                </div>

                {/* Primary Button */}
                <button
                  id="calc-whatsapp-share"
                  onClick={handleShareOnWhatsApp}
                  className="w-full flex items-center justify-center gap-2 rounded-none bg-[#8B7E66] hover:bg-[#A79A81] py-4 font-sans text-xs uppercase tracking-widest font-bold text-white transition-all cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4 text-[#1A1A1A]" />
                  <span>Enquire This Estimate</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Contact hotline helper */}
            <div className="text-center">
              <span className="font-sans text-xs text-slate-500">
                Prefer custom plans? Speak directly with our site supervisor: <br className="hidden sm:inline" />
                <a href="tel:+918871556176" className="font-bold text-[#1A1A1A] hover:text-[#8B7E66] underline">
                  +91 88715 56176
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
