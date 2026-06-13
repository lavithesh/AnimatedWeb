import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, toggleOpen }) => {
  return (
    <div className="border-b border-white/10 last:border-b-0 py-4">
      <button
        onClick={toggleOpen}
        className="w-full flex justify-between items-center text-left py-4 focus:outline-none group"
      >
        <span className="text-lg font-semibold text-white group-hover:text-coke-red transition-colors duration-300">
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="text-gray-400 group-hover:text-coke-red transition-colors duration-300"
        >
          <ChevronDown size={22} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="text-gray-400 text-sm leading-relaxed pb-6 pr-6 font-light">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'What makes the Coca-Cola Original Taste formulation so unique?',
      answer:
        'The unique formulation of Coca-Cola Original Taste relies on a highly guarded combination of natural flavors, carbonation, and quality sweeteners that have remained consistent for over a century, delivering that signature refreshing kick.',
    },
    {
      question: 'Is the PET plastic bottle packaging recyclable?',
      answer:
        'Yes, absolutely. All our plastic bottles are made of 100% recyclable food-grade PET material. We are highly committed to sustainability and our global "World Without Waste" initiative to recycle every bottle we distribute.',
    },
    {
      question: 'How long is the shelf life, and what is the ideal storage method?',
      answer:
        'The shelf life of this 2000 ml pack is 244 Days from the date of manufacture. For the ultimate sensory experience, we recommend storing the bottles in a cool, dry place away from direct sunlight, and serving them ice-cold.',
    },
    {
      question: 'How does the pincode checker work for fast delivery?',
      answer:
        'Our regional express distribution centers are hooked to our local logistics database. When you input your 6-digit pincode, our system verifies real-time stock and dispatch rider availability to give you an accurate delivery estimate.',
    },
  ];

  return (
    <section id="faq" className="relative py-24 bg-coke-black overflow-hidden border-b border-white/5">
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-coke-red/5 blur-[150px] pointer-events-none" />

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
            Got Questions?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mt-2 uppercase tracking-wide"
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="w-24 h-1 bg-coke-red mx-auto mt-4 rounded-full" />
        </div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10"
        >
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              toggleOpen={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
