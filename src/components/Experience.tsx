import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle, Award, Terminal, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';
import { PageKey } from '../types';

interface ExperienceProps {
  onNavigatePage?: (page: PageKey) => void;
}

export const Experience: React.FC<ExperienceProps> = ({ onNavigatePage }) => {
  // On home page, show top primary position for conciseness
  const homeExperiences = EXPERIENCE_LIST.slice(0, 1);

  return (
    <section id="experience" className="py-20 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
              <Briefcase className="w-3.5 h-3.5" />
              <span>CAREER HIGHLIGHTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
              Current Development Role
            </h2>
            <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
              Building production software, REST APIs, and database solutions in real-world IT team environments.
            </p>
          </div>

          {onNavigatePage && (
            <button
              onClick={() => {
                playClickSound();
                onNavigatePage('experience');
              }}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white shadow-xl shadow-[#D90429]/20 transition-all cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>View Full Career Timeline →</span>
            </button>
          )}
        </div>

        {/* Animated Timeline Container */}
        <div className="max-w-5xl mx-auto relative pl-6 sm:pl-10 border-l-2 border-[#2C2C2C]">
          {homeExperiences.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative group"
            >
              {/* Timeline Marker Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-[#191919] border-2 border-[#D90429] flex items-center justify-center group-hover:scale-125 transition-transform duration-300 shadow-lg shadow-[#D90429]/40">
                <div className="w-2 h-2 rounded-full bg-[#EF233C]" />
              </div>

              {/* Experience Glass Card */}
              <div
                onMouseEnter={playHoverSound}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-[#2C2C2C] hover:border-[#EF233C] transition-all duration-300 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[#2C2C2C]">
                  <div>
                    <span className="text-xs font-mono text-[#EF233C] tracking-widest uppercase block mb-1">
                      {exp.type} • {exp.period}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                      {exp.role}
                    </h3>
                    <h4 className="text-base sm:text-lg text-gray-300 font-medium mt-1">
                      {exp.company}
                    </h4>
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#111111] border border-[#2C2C2C] text-xs font-mono text-gray-300">
                      <MapPin className="w-3.5 h-3.5 text-[#EF233C]" />
                      <span>{exp.location}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#191919] border border-[#D90429]/40 text-xs font-mono text-[#EF233C]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.duration}</span>
                    </span>
                  </div>
                </div>

                <p className="text-[#B8B8B8] text-sm sm:text-base font-outfit mt-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mt-6 space-y-3">
                  <h5 className="text-xs font-mono text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#EF233C]" />
                    Core Development Focus:
                  </h5>
                  <ul className="grid grid-cols-1 gap-3 sm:gap-3.5 text-xs sm:text-sm text-gray-200 font-outfit">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141414] border border-[#2C2C2C] hover:border-[#EF233C]/40 transition-colors leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-[#EF233C] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-6 border-t border-[#2C2C2C] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-[#111111] border border-[#2C2C2C] text-xs font-mono text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {onNavigatePage && (
                    <button
                      onClick={() => {
                        playClickSound();
                        onNavigatePage('experience');
                      }}
                      className="text-xs font-mono text-[#EF233C] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>Read Full Work Breakdown</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
