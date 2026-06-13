import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Globe, Award, Truck } from 'lucide-react';

const WhyChoose = () => {
  const cards = [
    {
      icon: <Sparkles className="text-coke-red" size={28} />,
      title: 'Original Refreshing Taste',
      description: 'The unique, original formula that has been uplifting souls and creating happy moments for generations.',
    },
    {
      icon: <Globe className="text-coke-red" size={28} />,
      title: 'Trusted Worldwide Brand',
      description: 'Serving happiness across more than 200 countries, making it the most loved carbonated drink globally.',
    },
    {
      icon: <Award className="text-coke-red" size={28} />,
      title: 'Premium Quality Ingredients',
      description: 'Crafted under strict quality guidelines using only carefully sourced, top-grade carbonation ingredients.',
    },
    {
      icon: <Truck className="text-coke-red" size={28} />,
      title: 'Fast Delivery',
      description: 'Doorstep delivery at lightning-fast speeds to make sure you stay refreshed whenever, wherever.',
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="benefits" className="relative py-24 bg-coke-dark overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-coke-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-coke-red uppercase text-sm tracking-widest font-semibold"
          >
            Our Legacy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mt-2 uppercase tracking-wide"
          >
            Why Choose Coca-Cola
          </motion.h2>
          <div className="w-24 h-1 bg-coke-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="glass-card p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group border border-white/5"
            >
              {/* Subtle top red glow bar on hover */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-coke-red scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />

              {/* Glowing Icon container */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-coke-red/10 group-hover:border-coke-red/30 transition-all duration-300 mb-6 relative">
                <div className="absolute inset-0 rounded-2xl bg-coke-red/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">{card.icon}</div>
              </div>

              {/* Card Title */}
              <h3 className="text-xl font-bold font-display text-white mb-3 tracking-wide">
                {card.title}
              </h3>

              {/* Card Description */}
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChoose;
