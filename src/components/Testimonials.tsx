import React from 'react';
import { motion } from 'motion/react';
import { MessageSquareQuote, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { playHoverSound } from '../utils/sound';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>ENDORSEMENTS & REVIEWS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
            What Leads & Founders Say
          </h2>
          <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
            Feedback from team leaders, startup directors, and product managers who worked alongside me.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              onMouseEnter={playHoverSound}
              className="glass-card p-8 rounded-3xl border border-[#2C2C2C] hover:border-[#EF233C] transition-all duration-300 relative group flex flex-col justify-between glass-card-hover"
            >
              <div>
                {/* Rating Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#EF233C] text-[#EF233C]" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#2C2C2C] group-hover:text-[#EF233C]/40 transition-colors" />
                </div>

                <p className="text-sm text-gray-300 leading-relaxed italic font-outfit">
                  "{item.content}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-6 border-t border-[#2C2C2C] flex items-center space-x-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#2C2C2C]"
                />
                <div>
                  <h4 className="text-base font-bold font-heading text-white group-hover:text-[#EF233C] transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#B8B8B8] font-outfit">
                    {item.role} • <span className="text-gray-400">{item.company}</span>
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
