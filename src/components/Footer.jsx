import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-coke-black pt-16 pb-12 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand Info Column */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center space-x-2 group">
                <span className="font-display text-2xl sm:text-3xl font-black tracking-wider text-coke-red glow-text italic">
                  Coca-Cola
                </span>
                <span className="text-white font-light text-xs uppercase tracking-widest">
                  Signature
                </span>
              </a>
              <p className="mt-4 text-gray-400 text-sm font-light leading-relaxed max-w-sm">
                Taste the Feeling. Refreshing the world since 1886. Every drop of Coca-Cola Original Taste is designed to spark moments of optimism and happiness.
              </p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-display">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { name: 'Home Banner', href: '#home' },
                { name: 'Product Showcase', href: '#showcase' },
                { name: 'Why Choose Us', href: '#benefits' },
                { name: 'Core Features', href: '#features' },
                { name: 'Customer Reviews', href: '#reviews' },
                { name: 'Check Delivery', href: '#delivery' },
                { name: 'FAQ Accordion', href: '#faq' },
                { name: 'Contact Form', href: '#contact' }
              ].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScrollTo(e, link.href)}
                    className="text-gray-400 hover:text-coke-red text-sm font-light transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal / Contact Info Column */}
          <div className="md:col-span-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 font-display">
              Contact Information
            </h4>
            <p className="text-gray-400 text-sm font-light leading-relaxed mb-4">
              General Inquiries: <span className="text-white font-semibold">support@coca-cola.com</span>
              <br />
              Consumer Hotline: <span className="text-white font-semibold">1-800-241-2653</span>
              <br />
              Corporate Address: One Coca-Cola Plaza, Atlanta, Georgia, USA
            </p>
            <p className="text-xs text-gray-500 italic">
              All product names, logos, and brands are property of their respective owners.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/10 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} The Coca-Cola Company. All rights reserved. Created for demonstration purposes.
          </p>

          {/* Back to top button */}
          <button
            onClick={(e) => handleScrollTo(e, '#home')}
            className="flex items-center space-x-2 px-4 py-2 bg-white/5 hover:bg-coke-red border border-white/10 hover:border-coke-red text-gray-400 hover:text-white rounded-full transition-all duration-300 transform hover:scale-105 text-xs font-semibold uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
