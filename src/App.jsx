import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import WhyChoose from './components/WhyChoose';
import Features from './components/Features';
import Stats from './components/Stats';
import Reviews from './components/Reviews';
import Delivery from './components/Delivery';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-coke-black text-white selection:bg-coke-red selection:text-white">
      {/* Premium Floating Header */}
      <Navbar />

      {/* Hero Banner Section */}
      <Hero />

      {/* Product Detail Showcase & Custom Cart */}
      <ProductShowcase />

      {/* Brand Value Section */}
      <WhyChoose />

      {/* Technical Specifications Grid */}
      <Features />

      {/* Numerical Stats Counters */}
      <Stats />

      {/* Customer Feedback Cards */}
      <Reviews />

      {/* Zip Code Availability Checker */}
      <Delivery />

      {/* FAQ Accordion Elements */}
      <FAQ />

      {/* Newsletter Block */}
      <Newsletter />

      {/* Contact Inputs Area */}
      <Contact />

      {/* Footer Branding, Links, and Back-to-top */}
      <Footer />
    </div>
  );
}

export default App;
