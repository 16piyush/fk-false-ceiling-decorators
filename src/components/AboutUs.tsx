/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Check, ShieldCheck, HeartHandshake, Award, Timer, Compass, Users } from 'lucide-react';
import luxuryGypsum from '../assets/images/luxury_gypsum_ceiling_1783013145776.jpg';

const ADVANTAGES = [
  {
    title: 'Premium Quality Materials',
    description: 'We only partner with trusted brands like Saint-Gobain Gyproc and high-gauge structural framework suppliers.',
    icon: ShieldCheck,
  },
  {
    title: 'Modern Custom Designs',
    description: 'From minimal circular trays to multi-level floating borders, we create designs tailored to your lighting needs.',
    icon: Compass,
  },
  {
    title: 'Experienced Installation Team',
    description: 'Our certified plasterboard carpenters and LED technician crews have over 10+ years of hands-on experience.',
    icon: Users,
  },
  {
    title: 'Affordable Pricing',
    description: 'Enjoy high-end false ceiling aesthetics with flexible material grades that match your planned budget parameters.',
    icon: Award,
  },
  {
    title: 'On-Time Project Delivery',
    description: 'We complete standard rooms in 2-4 days. Clean, dust-contained, and fully polished without timeline overruns.',
    icon: Timer,
  },
  {
    title: 'Free Site Visits & Audits',
    description: 'Book a visit with zero commitment. We come to your site, take precise laser measurements, and present sample materials.',
    icon: HeartHandshake,
  },
];

export default function AboutUs() {
  const handleSiteVisit = () => {
    const text = encodeURIComponent('Hello F K False Ceiling Decorators, I saw your site and would like to book a Free Site Visit and measurement assessment.');
    window.open(`https://wa.me/918871556176?text=${text}`, '_blank');
  };

  return (
    <section id="about" className="bg-[#FDFCFB] py-24 px-4 sm:px-6 lg:px-8 border-b border-[#1A1A1A]/10 scroll-mt-10">
      <div className="mx-auto max-w-7xl">
        {/* Bento/Two-Column Brand Welcome */}
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Text narrative */}
          <div className="lg:col-span-7 space-y-6 border-l-2 border-[#8B7E66] pl-6">
            <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
              Trusted Since 2014
            </span>
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl leading-tight">
              Welcome to <br />
              <span className="font-serif italic font-normal text-[#8B7E66]">F K False Ceiling Decorators</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed text-slate-600">
              At F K False Ceiling Decorators, we provide high-quality false ceiling and interior decoration services with modern designs, premium materials, and professional installation. Our goal is to deliver elegant, durable, and affordable ceiling solutions for homes, offices, shops, and commercial spaces.
            </p>
            <p className="font-sans text-xs leading-relaxed text-slate-500">
              Every ceiling layout we construct is backed by engineering-first metal suspension grids. We guarantee complete alignment, seamless joint compound fills, and precise spotlight holes, so your final coat of paint looks immaculate under LED glow.
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <button
                onClick={handleSiteVisit}
                className="rounded-none bg-[#8B7E66] hover:bg-[#A79A81] py-4 px-8 font-sans text-xs uppercase tracking-widest font-bold text-white transition-all cursor-pointer"
              >
                Schedule Free Site Visit
              </button>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-sans text-[11px] uppercase tracking-wider font-semibold text-slate-600">
                  Site Supervisors active today
                </span>
              </div>
            </div>
          </div>

          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="aspect-4/3 overflow-hidden rounded-none bg-slate-900 shadow-xl border border-[#1A1A1A]">
              <img
                src={luxuryGypsum}
                alt="False Ceiling Installation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Quick numeric facts */}
            <div className="absolute -bottom-6 -left-6 rounded-none bg-[#1A1A1A] p-5 text-white shadow-2xl border border-white/10 hidden sm:block">
              <div className="font-serif text-3xl font-black text-[#8B7E66]">99.8%</div>
              <div className="font-sans text-[10px] uppercase tracking-widest text-[#A79A81] font-bold mt-1">
                Satisfaction Rate
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose Us - Advantages Grid */}
        <div className="mt-28 border-t border-[#1A1A1A]/10 pt-20">
          <div className="max-w-3xl border-l-2 border-[#8B7E66] pl-6 text-left mb-16">
            <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
              Our Commitments To You
            </span>
            <h3 className="mt-2 font-serif text-2xl font-black tracking-tight text-[#1A1A1A] sm:text-3xl md:text-4xl leading-tight">
              Why Homeowners & <br />
              <span className="font-serif italic font-normal text-[#8B7E66]">Architects Choose F K</span>
            </h3>
            <p className="mt-4 font-sans text-sm text-slate-500 max-w-2xl leading-relaxed">
              We focus on delivering high standards of service. Here are the core pillars that guide our workflow.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <div
                  key={idx}
                  className="rounded-none border border-[#1A1A1A] bg-[#FDFCFB] p-6 hover:shadow-[4px_4px_0px_0px_#8B7E66] transition-all duration-300"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-none bg-[#8B7E66]/10 text-[#8B7E66] border border-[#8B7E66]/30">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="mt-4 font-serif text-base font-bold text-[#1A1A1A]">
                    {adv.title}
                  </h4>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-slate-600">
                    {adv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
