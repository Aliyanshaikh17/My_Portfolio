import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, CheckCircle2, BookOpen } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import { playHoverSound } from '../utils/sound';

export const Education: React.FC = () => {
  return (
    <section className="py-20 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
            Education & Computer Science Foundation
          </h2>
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-3xl mx-auto space-y-6">
          {EDUCATION_LIST.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onMouseEnter={playHoverSound}
              className="glass-card p-8 rounded-3xl border border-[#2C2C2C] hover:border-[#EF233C] transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#2C2C2C]">
                <div>
                  <span className="text-xs font-mono text-[#EF233C] tracking-widest uppercase block mb-1">
                    {edu.status} • {edu.period}
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-white">
                    {edu.degree}
                  </h3>
                  <h4 className="text-base text-gray-300 font-medium mt-1">
                    {edu.institution}
                  </h4>
                </div>

                <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-[#111111] border border-[#2C2C2C] text-xs font-mono text-gray-300">
                  <MapPin className="w-3.5 h-3.5 text-[#EF233C]" />
                  <span>{edu.location}</span>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block mb-2">
                  ACADEMIC HIGHLIGHTS & CORE COURSEWORK:
                </span>
                {edu.highlights.map((item, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs sm:text-sm text-[#B8B8B8] font-outfit">
                    <CheckCircle2 className="w-4 h-4 text-[#EF233C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
