import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Globe, Star, MessageSquare } from 'lucide-react';

const StatCounter = ({ target, duration = 2, suffix = '', isFloat = false }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseFloat(target);
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const incrementTime = 30; // Milliseconds per update
    const totalSteps = Math.ceil(totalMiliseconds / incrementTime);
    const stepValue = (end - start) / totalSteps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const current = start + stepValue * step;
      if (step >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(isFloat ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration, isFloat]);

  return <span ref={ref}>{isFloat ? count.toFixed(1) : count}{suffix}</span>;
};

const Stats = () => {
  const statsList = [
    {
      icon: <Users size={28} className="text-coke-red" />,
      value: '100',
      suffix: 'M+',
      label: 'Happy Customers',
      description: 'Satisfying thirsts worldwide every single day.'
    },
    {
      icon: <Globe size={28} className="text-coke-red" />,
      value: '200',
      suffix: '+',
      label: 'Countries Served',
      description: 'An international legacy since 1886.'
    },
    {
      icon: <Star size={28} className="text-coke-red" />,
      value: '4.2',
      suffix: '★',
      label: 'User Rating',
      description: 'Highly rated for its original, iconic flavor.',
      isFloat: true
    },
    {
      icon: <MessageSquare size={28} className="text-coke-red" />,
      value: '101',
      suffix: '+',
      label: 'Verified Reviews',
      description: 'Genuine testimonials from our global community.'
    }
  ];

  return (
    <section className="relative py-20 bg-coke-dark overflow-hidden border-y border-white/5">
      {/* Background glow highlights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-coke-red/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-coke-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-3xl flex flex-col items-center text-center border border-white/5 relative overflow-hidden group"
            >
              {/* Decorative radial background overlay */}
              <div className="absolute inset-0 bg-radial-gradient from-coke-red/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Stat Icon */}
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 mb-4 group-hover:bg-coke-red/10 group-hover:border-coke-red/20 transition-all duration-300">
                {stat.icon}
              </div>

              {/* Stat Value */}
              <div className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight mt-2">
                <StatCounter
                  target={stat.value}
                  suffix={stat.suffix}
                  isFloat={stat.isFloat}
                />
              </div>

              {/* Stat Label */}
              <h3 className="text-md font-semibold text-gray-300 uppercase tracking-widest mt-3">
                {stat.label}
              </h3>

              {/* Stat Description */}
              <p className="text-gray-400 text-xs font-light leading-relaxed mt-2 max-w-[200px]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
