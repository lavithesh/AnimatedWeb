import React from 'react';
import { motion } from 'framer-motion';
import { CupSoda, Package, Sparkles, CalendarRange, Crown, Users } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <CupSoda className="text-coke-red" size={24} />,
      title: '2000 ml Quantity',
      subtitle: '8 individual 250ml units packed in a single bundle for complete satisfaction.',
    },
    {
      icon: <Package className="text-coke-red" size={24} />,
      title: 'Plastic Bottle Packaging',
      subtitle: 'Sturdy, lightweight, leak-proof, and recyclable PET bottle packaging.',
    },
    {
      icon: <Sparkles className="text-coke-red" size={24} />,
      title: 'Carbonated Beverage',
      subtitle: 'Infused with carbonation that delivers the signature fizz and refreshing punch.',
    },
    {
      icon: <CalendarRange className="text-coke-red" size={24} />,
      title: '244 Days Shelf Life',
      subtitle: 'Longer shelf life ensuring maximum freshness and consistency from factory to fridge.',
    },
    {
      icon: <Crown className="text-coke-red" size={24} />,
      title: 'Premium Taste',
      subtitle: 'The original iconic flavor profile crafted with precision sweetness and acidity.',
    },
    {
      icon: <Users className="text-coke-red" size={24} />,
      title: 'Family Pack',
      subtitle: 'Perfectly portioned for parties, gatherings, family dinners, and movie nights.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="features" className="relative py-24 bg-coke-black overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-coke-red/5 blur-[150px] pointer-events-none" />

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
            Product Features
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mt-2 uppercase tracking-wide"
          >
            Crafted for Perfection
          </motion.h2>
          <div className="w-24 h-1 bg-coke-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-coke-red/30 transition-all duration-300 group flex items-start space-x-4 relative"
            >
              {/* Outer hover border glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-coke-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

              {/* Icon Container */}
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 group-hover:bg-coke-red/10 group-hover:border-coke-red/20 transition-all duration-300">
                {feature.icon}
              </div>

              {/* Text Area */}
              <div>
                <h3 className="text-lg font-bold font-display text-white group-hover:text-coke-red transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm mt-1.5 leading-relaxed font-light">
                  {feature.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
