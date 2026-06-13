import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle', 'loading', 'success', 'error'
  const [message, setMessage] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || email.trim() === '') {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus('error');
      setMessage('Please enter a valid email address (e.g. name@example.com).');
      return;
    }

    setStatus('loading');

    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setMessage('Thank you for subscribing! Stay refreshed.');
      setEmail('');
      // Trigger a small burst of confetti
      confetti({
        particleCount: 50,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#E61C24', '#ffffff']
      });
    }, 1200);
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-coke-black to-coke-dark overflow-hidden border-b border-white/5">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-coke-red/5 blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden"
        >
          {/* Section Header */}
          <div className="mb-8">
            <span className="inline-block px-3 py-1 mb-4 rounded-full bg-coke-red/10 text-coke-red text-xs font-semibold uppercase tracking-widest border border-coke-red/20">
              Join Our Newsletter
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-white uppercase tracking-wide">
              Stay Refreshed
            </h2>
            <p className="text-gray-400 text-sm sm:text-base font-light mt-3 max-w-xl mx-auto leading-relaxed">
              Subscribe to get exclusive promotions, limited-edition flavor releases, and quick updates right in your inbox.
            </p>
          </div>

          {/* Subscription Form */}
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 items-stretch max-w-lg mx-auto">
            <div className="relative flex-grow">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-coke-red focus:bg-white/10 transition-all duration-300"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-8 py-4 bg-coke-red hover:bg-white hover:text-coke-red text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-95 uppercase tracking-wider disabled:opacity-50 whitespace-nowrap"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>

          {/* Validation Feedback */}
          <div className="mt-4 min-h-[30px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 text-green-400 text-sm font-semibold"
                >
                  <CheckCircle2 size={16} />
                  <span>{message}</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 text-red-400 text-sm font-semibold"
                >
                  <AlertCircle size={16} />
                  <span>{message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
