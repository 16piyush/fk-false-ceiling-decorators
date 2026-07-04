/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, MapPin, Mail, ClipboardList, CheckCircle, Clock } from 'lucide-react';
import { ContactQuery } from '../types';

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactQuery>({
    name: '',
    phone: '',
    city: '',
    areaSqFt: 150,
    ceilingType: 'Gypsum False Ceiling',
    message: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!formData.name || !formData.phone) {
      setErrorMsg('Please fill out your Name and Phone number.');
      return;
    }

    // Build WhatsApp message payload
    const text = `Hello F K False Ceiling Decorators,\n\nI would like to request an official consultation / quotation. Here are my details:\n\n` +
      `- Client Name: *${formData.name}*\n` +
      `- Phone Number: *${formData.phone}*\n` +
      `- Site City/Area: *${formData.city || 'Not Specified'}*\n` +
      `- Ceiling Interest: *${formData.ceilingType}*\n` +
      `- Planned Area: *${formData.areaSqFt} sq.ft*\n` +
      `- Client Message: *${formData.message || 'No additional comment'}*\n\n` +
      `Please confirm your team's availability for a Free physical Site Visit.`;

    window.open(`https://wa.me/918871556176?text=${encodeURIComponent(text)}`, '_blank');
    setIsSubmitted(true);
  };

  const handleCall = () => {
    window.location.href = 'tel:+918871556176';
  };

  return (
    <section id="contact" className="bg-[#FDFCFB] py-24 px-4 sm:px-6 lg:px-8 scroll-mt-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          
          {/* Business Coordinates Column */}
          <div className="lg:col-span-5 space-y-8 border-l-2 border-[#8B7E66] pl-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] font-bold text-[#8B7E66]">
                Get In Touch
              </span>
              <h2 className="mt-2 font-serif text-3xl font-extrabold tracking-tight text-[#1A1A1A] sm:text-4xl md:text-5xl leading-tight">
                Ready to Upgrade <br />
                <span className="font-serif italic font-normal text-[#8B7E66]">Your Space?</span>
              </h2>
              <p className="mt-4 font-sans text-sm text-slate-600 leading-relaxed">
                Connect with F K False Ceiling Decorators. Whether you are remodeling a single master bedroom, a modern office, or an entire commercial complex, our team is ready to bring premium finishes to your site.
              </p>
            </div>

            {/* Quick Contact Cards */}
            <div className="space-y-4">
              {/* Direct Hotline */}
              <div
                onClick={handleCall}
                className="flex items-start gap-4 rounded-none bg-white border border-[#1A1A1A]/25 p-5 hover:border-[#1A1A1A] hover:shadow-[4px_4px_0px_0px_#8B7E66] cursor-pointer transition-all duration-300"
              >
                <div className="rounded-none bg-[#8B7E66]/10 p-3 text-[#8B7E66] border border-[#8B7E66]/30">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-[#8B7E66] font-bold">
                    Direct Call Hotline
                  </span>
                  <span className="mt-1 block font-serif text-lg font-bold text-[#1A1A1A] hover:text-[#8B7E66] transition-colors">
                    +91 88715 56176
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Click to dial instantly from your device.
                  </span>
                </div>
              </div>

              {/* Chat on WhatsApp */}
              <div
                onClick={() => {
                  const text = encodeURIComponent('Hello F K False Ceiling Decorators, I want to initiate a chat with your ceiling supervisor.');
                  window.open(`https://wa.me/918871556176?text=${text}`, '_blank');
                }}
                className="flex items-start gap-4 rounded-none bg-white border border-[#1A1A1A]/25 p-5 hover:border-[#1A1A1A] hover:shadow-[4px_4px_0px_0px_#8B7E66] cursor-pointer transition-all duration-300"
              >
                <div className="rounded-none bg-emerald-500/10 p-3 text-emerald-600 border border-emerald-500/20">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-[#8B7E66] font-bold">
                    Quick WhatsApp Messenger
                  </span>
                  <span className="mt-1 block font-serif text-lg font-bold text-[#1A1A1A] hover:text-emerald-600 transition-colors">
                    +91 88715 56176
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    Average response time under 10 minutes.
                  </span>
                </div>
              </div>

              {/* Free site consultation info */}
              <div className="flex items-start gap-4 rounded-none bg-[#1A1A1A] border border-white/10 p-5 text-white">
                <div className="rounded-none bg-[#8B7E66]/20 p-3 text-[#8B7E66] border border-[#8B7E66]/30">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] uppercase tracking-widest text-[#8B7E66] font-bold">
                    Consultation Hours
                  </span>
                  <span className="mt-1 block font-serif text-base font-bold">
                    8:00 AM - 10:00 PM (All Days)
                  </span>
                  <span className="mt-1 block text-xs text-slate-400">
                    Our estimators travel across major locations including local commercial centers.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Request Form Card */}
          <div className="lg:col-span-7 rounded-none border border-[#1A1A1A] bg-[#FDFCFB] p-6 sm:p-8 hover:shadow-[6px_6px_0px_0px_#8B7E66] transition-all duration-300">
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A] flex items-center gap-2 border-b border-[#1A1A1A]/10 pb-4">
              <ClipboardList className="h-5.5 w-5.5 text-[#8B7E66]" />
              <span>Book Your Site Measurement</span>
            </h3>
            <p className="mt-4 text-xs text-slate-500">
              Provide basic information. We prepare material samples to present during the appointment.
            </p>

            {errorMsg && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs font-semibold rounded-none">
                {errorMsg}
              </div>
            )}

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4 font-sans"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-slate-700">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rajesh Kumar"
                        className="mt-1.5 w-full rounded-none border border-[#1A1A1A]/20 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#8B7E66] transition-colors"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-slate-700">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className="mt-1.5 w-full rounded-none border border-[#1A1A1A]/20 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#8B7E66] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* Location/City */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-slate-700">Site Location / City</label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Indore, Madhya Pradesh"
                        className="mt-1.5 w-full rounded-none border border-[#1A1A1A]/20 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#8B7E66] transition-colors"
                      />
                    </div>

                    {/* Ceiling Type Selection */}
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-bold text-slate-700">Ceiling Style Interest</label>
                      <select
                        value={formData.ceilingType}
                        onChange={(e) => setFormData({ ...formData, ceilingType: e.target.value })}
                        className="mt-1.5 w-full rounded-none border border-[#1A1A1A]/20 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#8B7E66] transition-colors cursor-pointer"
                      >
                        <option value="Gypsum False Ceiling">Gypsum False Ceiling</option>
                        <option value="POP False Ceiling">POP False Ceiling</option>
                        <option value="PVC Ceiling Panels">PVC Ceiling Panels</option>
                        <option value="Modular Grid Ceiling">Modular Grid Ceiling</option>
                        <option value="LED Ceiling Lighting Only">LED Ceiling Lighting Only</option>
                      </select>
                    </div>
                  </div>

                  {/* Estimated Area Slider Input */}
                  <div>
                    <div className="flex justify-between items-center text-xs uppercase tracking-wider font-bold text-slate-700">
                      <span>Estimated Ceiling Area</span>
                      <span className="font-mono text-white bg-[#8B7E66] px-2.5 py-1 rounded-none text-[11px]">{formData.areaSqFt} Sq.Ft</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="3000"
                      step="25"
                      value={formData.areaSqFt}
                      onChange={(e) => setFormData({ ...formData, areaSqFt: Number(e.target.value) })}
                      className="mt-3 w-full cursor-pointer h-1 bg-slate-200"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-bold text-slate-700">Message or Custom Requirements</label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Specify if you require double-height layout, custom paint, LED profile tracks, etc."
                      className="mt-1.5 w-full rounded-none border border-[#1A1A1A]/20 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none focus:border-[#8B7E66] transition-colors"
                    />
                  </div>

                  {/* Primary submit */}
                  <div className="pt-2">
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 rounded-none bg-[#1A1A1A] hover:bg-[#8B7E66] py-4 font-sans text-xs uppercase tracking-widest font-bold text-white shadow-md cursor-pointer transition-colors"
                    >
                      <MessageSquare className="h-5 w-5" />
                      <span>Request Free Quote on WhatsApp</span>
                    </button>
                    <p className="mt-3 text-center text-[10px] text-slate-400 italic font-semibold">
                      *Clicking redirects you to WhatsApp with structured text. No spam. You maintain complete privacy.
                    </p>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-12 text-center py-12 px-6 rounded-none bg-white border border-[#1A1A1A]"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-none bg-[#8B7E66]/10 text-[#8B7E66] border border-[#8B7E66]/30">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h4 className="mt-4 font-serif text-xl font-bold text-[#1A1A1A]">Enquiry Prepared!</h4>
                  <p className="mt-2 font-sans text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                    We have opened your WhatsApp messenger with the prefilled layout details. Send the message to instantly establish contact with our site supervisor.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', phone: '', city: '', areaSqFt: 150, ceilingType: 'Gypsum False Ceiling', message: '' });
                    }}
                    className="mt-6 rounded-none bg-transparent border border-[#1A1A1A] hover:bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-700 cursor-pointer transition-all"
                  >
                    Submit Another Query
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
