/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import CostCalculator from './components/CostCalculator';
import DesignSimulator from './components/DesignSimulator';
import GallerySection from './components/GallerySection';
import AboutUs from './components/AboutUs';
import FAQSection from './components/FAQSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-slate-50 font-sans antialiased text-slate-800 selection:bg-amber-500 selection:text-slate-950">
      {/* Premium Sticky Navigation */}
      <Header />

      {/* Hero Slideshow Section with Core CTA Actions */}
      <Hero />

      {/* Services Specifications Grid with Materials Specs Drawer */}
      <Services />

      {/* Interactive False Ceiling Cost Estimator */}
      <CostCalculator />

      {/* Choose Your Ceiling Design/Ambiance Simulator */}
      <DesignSimulator />

      {/* Complete Project Portfolio and Category Lightbox */}
      <GallerySection />

      {/* About the Business and Value Pillars (Why Choose Us) */}
      <AboutUs />

      {/* Frequently Asked Questions collapsible accordions */}
      <FAQSection />

      {/* Request Site Measurement Query Form */}
      <ContactForm />

      {/* Dark Footer with full coordinates */}
      <Footer />
    </div>
  );
}
