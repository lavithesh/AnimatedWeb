import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight, Plus, Minus, Star, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const ProductShowcase = () => {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const details = [
    { label: 'Brand', value: 'Coca-Cola' },
    { label: 'Quantity', value: '2000 ml (8 × 250 ml)' },
    { label: 'Type', value: 'Carbonated Beverage' },
    { label: 'Container Type', value: 'Plastic Bottle' },
    { label: 'Flavor', value: 'Original Taste' },
    { label: 'Shelf Life', value: '244 Days' },
  ];

  const handleBuyNow = () => {
    // Launch a premium multi-angle confetti spray
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#E61C24', '#ffffff', '#000000']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#E61C24', '#ffffff', '#000000']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleAddToCart = () => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#E61C24', '#ffffff']
    });
  };

  return (
    <section id="showcase" className="relative py-24 bg-gradient-to-b from-coke-black to-coke-dark overflow-hidden">
      {/* Decorative backdrop */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-coke-red/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-coke-red uppercase text-sm tracking-widest font-semibold"
          >
            Premium Showcase
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mt-2 uppercase tracking-wide"
          >
            Original Taste Pack
          </motion.h2>
          <div className="w-24 h-1 bg-coke-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Large Product Image Preview */}
          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute w-[350px] h-[350px] rounded-full bg-coke-red/10 blur-[80px] -z-10 animate-pulse" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[400px] flex justify-center items-center drop-shadow-[0_20px_45px_rgba(230,28,36,0.25)]"
            >
              <img
                src="/coke_bottle.png"
                alt="Coca-Cola Bottle Premium Preview"
                className="w-[85%] h-auto object-contain hover:scale-105 transition-transform duration-500"
              />
              
              {/* Floating rating badge */}
              <div className="absolute top-8 right-2 glass-panel px-4 py-2 rounded-2xl flex items-center space-x-1.5 shadow-lg border border-white/10">
                <Star className="text-yellow-400 fill-yellow-400" size={16} />
                <span className="text-white text-sm font-bold">4.2</span>
                <span className="text-gray-400 text-xs">(101+)</span>
              </div>

              {/* Heart icon */}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="absolute bottom-8 left-2 p-3 rounded-full glass-panel border border-white/10 hover:bg-coke-red/20 text-white transition-colors duration-300"
              >
                <Heart size={20} className={isFavorite ? 'fill-coke-red text-coke-red' : ''} />
              </button>
            </motion.div>
          </div>

          {/* Product Specifications and Purchase Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
            >
              {/* Top Banner Tag */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                    Coca-Cola Original Taste
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">Plastic Bottle Pack (8 × 250 ml)</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl sm:text-4xl font-black text-coke-red glow-text font-display">
                    ₹10
                  </div>
                  <span className="text-gray-400 text-xs line-through block">₹40</span>
                </div>
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-white/10 my-6" />

              {/* Product Specifications Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {details.map((detail, index) => (
                  <div key={index} className="p-3 bg-white/5 rounded-2xl border border-white/5">
                    <span className="block text-xs text-gray-400 uppercase tracking-wider">
                      {detail.label}
                    </span>
                    <span className="block text-white text-sm font-semibold mt-0.5">
                      {detail.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-white/10 my-6" />

              {/* Interactive Selector and Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Quantity Control */}
                <div className="flex items-center bg-white/5 rounded-full border border-white/10 p-1.5 w-full sm:w-auto justify-between">
                  <button
                    onClick={decrementQty}
                    className="p-2.5 rounded-full hover:bg-white/10 text-white transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-lg font-bold px-6 text-white min-w-[40px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQty}
                    className="p-2.5 rounded-full hover:bg-white/10 text-white transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Add To Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex items-center justify-center space-x-2 w-full py-4 glass-panel-light hover:bg-white/10 text-white font-semibold rounded-full border border-white/15 transition-all duration-300 transform hover:scale-[1.02]"
                >
                  <ShoppingBag size={18} />
                  <span>Add to Cart</span>
                </button>
              </div>

              {/* Buy Now Primary CTA */}
              <div className="mt-4">
                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 bg-coke-red text-white font-bold rounded-full border border-coke-red shadow-lg shadow-coke-red/10 hover:shadow-coke-red/30 hover:bg-white hover:text-coke-red transition-all duration-300 transform hover:scale-[1.02] uppercase tracking-wider flex items-center justify-center space-x-2"
                >
                  <span>Buy Now (₹{(quantity * 10).toFixed(2)})</span>
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Tiny note */}
              <p className="text-[10px] text-gray-500 text-center mt-4 uppercase tracking-widest">
                *Limited Time Offer. Free delivery on orders above ₹100.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
