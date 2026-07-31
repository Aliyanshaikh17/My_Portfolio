import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Code2, Terminal, CheckCircle2, Sparkles, X, ChevronRight, Layers, ArrowRight, ShieldCheck } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SkillItem, PageKey } from '../types';
import { playClickSound, playHoverSound } from '../utils/sound';

interface SkillsProps {
  onNavigatePage?: (page: PageKey) => void;
}

export const Skills: React.FC<SkillsProps> = ({ onNavigatePage }) => {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  React.useEffect(() => {
    if (selectedSkill) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedSkill]);

  // Home page top 6 essential core stack items
  const featuredSkills = [
    SKILL_CATEGORIES[0].skills[0], // Python
    SKILL_CATEGORIES[0].skills[1], // Django REST
    SKILL_CATEGORIES[1].skills[0], // PostgreSQL
    SKILL_CATEGORIES[2].skills[0], // React.js
    SKILL_CATEGORIES[3].skills[0], // JWT Auth
    SKILL_CATEGORIES[3].skills[1], // Vercel
  ].filter(Boolean);

  return (
    <section id="skills" className="py-20 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
              <Cpu className="w-3.5 h-3.5" />
              <span>CORE TECH STACK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
              Essential Tools & Stack
            </h2>
            <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
              Key technologies used to architect robust backends, database layers, and responsive web applications.
            </p>
          </div>

          {onNavigatePage && (
            <button
              onClick={() => {
                playClickSound();
                onNavigatePage('skills');
              }}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white shadow-xl shadow-[#D90429]/20 transition-all cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>Explore All Skills & Snippets →</span>
            </button>
          )}
        </div>

        {/* Featured Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              onClick={() => {
                playClickSound();
                setSelectedSkill(skill);
              }}
              onMouseEnter={playHoverSound}
              className="glass-card p-6 rounded-3xl border border-[#2C2C2C] hover:border-[#EF233C] transition-all duration-300 cursor-pointer relative overflow-hidden group glass-card-hover"
            >
              <div
                className="absolute top-0 right-0 w-28 h-28 rounded-full blur-2xl opacity-10 pointer-events-none group-hover:opacity-30 transition-opacity"
                style={{ backgroundColor: skill.color }}
              />

              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-[10px] font-mono text-gray-400 block mb-1">
                    {skill.experienceYears} Experience
                  </span>
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-[#EF233C] transition-colors">
                    {skill.name}
                  </h3>
                </div>

                <div className="relative w-12 h-12 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-[#2C2C2C]"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      strokeWidth="3.5"
                      strokeDasharray={`${skill.level}, 100`}
                      stroke={skill.color || '#EF233C'}
                      strokeLinecap="round"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-[10px] font-bold font-mono text-white">
                    {skill.level}%
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#B8B8B8] leading-relaxed font-outfit mb-4 line-clamp-2">
                {skill.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-[#2C2C2C] text-xs font-mono text-[#EF233C] group-hover:translate-x-1 transition-transform">
                <span>View Code Pattern</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sleek Dark Highlight Box */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <span className="px-3 py-1 rounded bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold uppercase">
                CODE QUALITY & TESTING
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Clean Architecture & Strict Typings
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit">
                Writing modular, testable Python ViewSets and strict TypeScript interfaces for smooth full-stack integration.
              </p>
            </div>

            {onNavigatePage && (
              <button
                onClick={() => {
                  playClickSound();
                  onNavigatePage('skills');
                }}
                onMouseEnter={playHoverSound}
                className="px-6 py-3 bg-[#191919] hover:bg-[#EF233C] border border-[#2C2C2C] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shrink-0 cursor-pointer"
              >
                Inspect Full Skills Matrix →
              </button>
            )}
          </div>
        </div>

        {/* Code Snippet Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[999] bg-[#080808]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-hidden"
              onClick={() => setSelectedSkill(null)}
              data-lenis-prevent
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[88vh] flex flex-col my-auto shadow-2xl relative text-white overflow-y-auto touch-pan-y"
                data-lenis-prevent
              >
                <button
                  onClick={() => {
                    playClickSound();
                    setSelectedSkill(null);
                  }}
                  className="absolute top-6 right-6 p-2 rounded-xl bg-[#191919] text-gray-400 hover:text-white hover:border-[#EF233C] border border-[#2C2C2C]"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-[#EF233C]" />
                  <span className="text-xs font-mono text-gray-400 uppercase">
                    SKILL DEEP DIVE
                  </span>
                </div>

                <h3 className="text-3xl font-bold font-heading text-white">
                  {selectedSkill.name}
                </h3>

                <p className="text-sm text-[#B8B8B8] mt-4 leading-relaxed font-outfit">
                  {selectedSkill.description}
                </p>

                {selectedSkill.codeExample && (
                  <div className="mt-6">
                    <span className="text-xs font-mono text-gray-400 block mb-2">
                      REAL CODE PATTERN:
                    </span>
                    <div className="p-4 rounded-2xl bg-[#080808] border border-[#2C2C2C] font-mono text-xs text-emerald-400 overflow-x-auto">
                      <pre>
                        <code>{selectedSkill.codeExample}</code>
                      </pre>
                    </div>
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-[#2C2C2C] flex justify-end">
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="px-5 py-2 rounded-xl bg-[#191919] text-xs font-mono text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
