import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      text: '"Multinational soft drink, what else? Enjoy merrily."',
      author: 'Mansoor Shaik',
      role: 'Verified Buyer',
      rating: 5,
      avatar: 'MS',
    },
    {
      text: '"Flipkart products are very useful to me personally."',
      author: 'Verified Buyer',
      role: 'Regular Customer',
      rating: 4.5,
      avatar: 'VB',
    },
    {
      text: '"I like it drink."',
      author: 'Jjs Senthil',
      role: 'Beverage Enthusiast',
      rating: 4,
      avatar: 'JS',
    },
  ];

  return (
    <section id="reviews" className="relative py-24 bg-coke-black overflow-hidden border-b border-white/5">
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-coke-red/5 blur-[120px] pointer-events-none" />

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
            Testimonials
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-black text-white mt-2 uppercase tracking-wide"
          >
            Customer Reviews
          </motion.h2>
          <div className="w-24 h-1 bg-coke-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-card p-8 rounded-3xl border border-white/5 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Quote Icon Overlay */}
              <Quote className="absolute top-6 right-6 text-white/5 group-hover:text-coke-red/10 transition-colors duration-500" size={56} />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => {
                    const isHalf = review.rating % 1 !== 0 && i === Math.floor(review.rating);
                    const isFull = i < Math.floor(review.rating);
                    return (
                      <Star
                        key={i}
                        size={16}
                        className={
                          isFull
                            ? 'text-yellow-400 fill-yellow-400'
                            : isHalf
                            ? 'text-yellow-400 fill-yellow-400 opacity-70'
                            : 'text-white/20'
                        }
                      />
                    );
                  })}
                </div>

                {/* Review Text */}
                <p className="text-gray-300 text-md font-light italic leading-relaxed mb-8 relative z-10">
                  {review.text}
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="flex items-center space-x-4 border-t border-white/10 pt-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-coke-red to-red-500 flex items-center justify-center text-white font-bold text-sm tracking-wide shadow-md">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="text-white font-bold text-md font-display tracking-wide">
                    {review.author}
                  </h4>
                  <p className="text-coke-red text-xs font-semibold uppercase tracking-widest mt-0.5">
                    {review.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
