import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Truck, Calendar, ShieldCheck, AlertCircle } from 'lucide-react';

const Delivery = () => {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState(null); // 'idle', 'loading', 'available', 'unavailable', 'error'
  const [info, setInfo] = useState(null);

  const handleCheck = (e) => {
    e.preventDefault();
    if (!pincode || pincode.trim() === '') {
      setStatus('error');
      setInfo('Please enter a valid pincode.');
      return;
    }

    const cleanedPincode = pincode.trim();
    const isSixDigits = /^\d{6}$/.test(cleanedPincode);

    if (!isSixDigits) {
      setStatus('error');
      setInfo('Pincode must be a 6-digit number.');
      return;
    }

    setStatus('loading');

    // Simulate network latency for verification
    setTimeout(() => {
      // If pincode starts with '0' or '9', say unavailable to showcase both states.
      // Else say available.
      if (cleanedPincode.startsWith('0') || cleanedPincode.startsWith('9')) {
        setStatus('unavailable');
        setInfo('We currently do not deliver to this pincode. Try another location.');
      } else {
        setStatus('available');
        // Randomize delivery times slightly
        const days = cleanedPincode.charCodeAt(2) % 2 === 0 ? '24 Hours' : '2-3 Business Days';
        setInfo({
          time: days,
          partner: 'Coke Logistics Express',
          safety: 'Contactless Delivery Ensured'
        });
      }
    }, 1200);
  };

  return (
    <section id="delivery" className="relative py-24 bg-gradient-to-b from-coke-dark to-coke-black overflow-hidden border-b border-white/5">
      <div className="absolute bottom-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-coke-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-coke-red uppercase text-sm tracking-widest font-semibold"
          >
            Logistics & Delivery
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mt-2 uppercase tracking-wide"
          >
            Check Availability
          </motion.h2>
          <div className="w-24 h-1 bg-coke-red mx-auto mt-4 rounded-full" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 shadow-2xl"
        >
          <form onSubmit={handleCheck} className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full flex-grow">
              <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Enter 6-digit Delivery Pincode (e.g. 560001)"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-coke-red focus:bg-white/10 transition-all duration-300"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full md:w-auto px-8 py-4 bg-coke-red hover:bg-white hover:text-coke-red text-white font-bold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] active:scale-95 uppercase tracking-wide whitespace-nowrap min-w-[160px] disabled:opacity-50"
            >
              {status === 'loading' ? 'Checking...' : 'Check Delivery'}
            </button>
          </form>

          {/* Results Area */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {status === 'loading' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center justify-center space-x-3 text-gray-400 py-6"
                >
                  <div className="w-6 h-6 border-2 border-coke-red border-t-transparent rounded-full animate-spin" />
                  <span>Verifying pincode with regional distributors...</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center space-x-3"
                >
                  <AlertCircle size={22} className="flex-shrink-0" />
                  <span className="text-sm font-semibold">{info}</span>
                </motion.div>
              )}

              {status === 'unavailable' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-5 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center space-x-3"
                >
                  <AlertCircle size={22} className="flex-shrink-0" />
                  <span className="text-sm font-semibold">{info}</span>
                </motion.div>
              )}

              {status === 'available' && info && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                  {/* Delivery Speed Card */}
                  <div className="p-5 rounded-2xl bg-green-500/5 border border-green-500/20 flex flex-col items-center text-center">
                    <Truck className="text-green-400 mb-2" size={24} />
                    <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                      Estimated Speed
                    </span>
                    <span className="text-white text-md font-bold mt-1">{info.time}</span>
                  </div>

                  {/* Logistics Carrier Card */}
                  <div className="p-5 rounded-2xl bg-green-500/5 border border-green-500/20 flex flex-col items-center text-center">
                    <Calendar className="text-green-400 mb-2" size={24} />
                    <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                      Logistic Partner
                    </span>
                    <span className="text-white text-md font-bold mt-1">{info.partner}</span>
                  </div>

                  {/* Safety Assurance Card */}
                  <div className="p-5 rounded-2xl bg-green-500/5 border border-green-500/20 flex flex-col items-center text-center">
                    <ShieldCheck className="text-green-400 mb-2" size={24} />
                    <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                      Safety Guarantee
                    </span>
                    <span className="text-white text-md font-bold mt-1">{info.safety}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Delivery;
