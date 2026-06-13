import React, { useState, useEffect } from 'react';
import { Menu, X, Flame } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Showcase', href: '#showcase' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Features', href: '#features' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Check Delivery', href: '#delivery' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-panel py-4 shadow-lg border-b border-white/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="flex items-center space-x-2 group">
          <span className="font-display text-2xl lg:text-3xl font-black tracking-wider text-coke-red glow-text italic">
            Coca-Cola
          </span>
          <span className="text-white font-light text-sm uppercase tracking-widest hidden sm:inline-block">
            Signature
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="text-gray-300 hover:text-coke-red text-sm font-medium tracking-wide transition-colors duration-300 relative group"
            >
              {item.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-coke-red transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center">
          <a
            href="#showcase"
            onClick={(e) => handleScrollTo(e, '#showcase')}
            className="px-6 py-2.5 bg-coke-red text-white text-sm font-semibold tracking-wider rounded-full shadow-lg hover:bg-white hover:text-coke-red transition-all duration-300 transform hover:scale-105 border border-coke-red hover:border-white uppercase"
          >
            Buy Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white hover:text-coke-red transition-colors focus:outline-none"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-y-0 right-0 w-full max-w-xs bg-coke-black/95 backdrop-blur-xl border-l border-white/10 z-40 transform transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full justify-between p-8">
          <div className="flex flex-col space-y-6 pt-12">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="text-xl font-medium text-gray-200 hover:text-coke-red transition-colors py-2 border-b border-white/5"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col space-y-4">
            <a
              href="#showcase"
              onClick={(e) => handleScrollTo(e, '#showcase')}
              className="w-full py-3 bg-coke-red text-center text-white text-md font-semibold tracking-wider rounded-full hover:bg-white hover:text-coke-red transition-all duration-300 uppercase"
            >
              Buy Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
