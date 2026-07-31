import React from 'react';
import { motion } from 'motion/react';
import { User, Code2, Server, Database, Sparkles, CheckCircle2, Rocket, Heart, ArrowRight, ShieldCheck, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sound';
import { PageKey } from '../types';

interface AboutProps {
  onNavigatePage?: (page: PageKey) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigatePage }) => {
  const stats = [
    { label: 'GitHub Commits', count: '500+', subtext: 'Continuous Shipping' },
    { label: 'Projects Built', count: '5+', subtext: 'Django & React Apps' },
    { label: 'Uptime Mindset', count: '99.9%', subtext: 'Resilient Backends' },
    { label: 'Code Craftsmanship', count: '100%', subtext: 'No Shortcuts Taken' },
  ];

  return (
    <section id="about" className="py-20 relative bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
              <User className="w-3.5 h-3.5" />
              <span>ABOUT ALIYAN SHAIKH</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
              Passionate About Building Products That Matter
            </h2>
            <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit leading-relaxed">
              Python Full Stack Developer based in Nashik, Maharashtra, specializing in scalable web systems and clean REST API design.
            </p>
          </div>

          {onNavigatePage && (
            <button
              onClick={() => {
                playClickSound();
                onNavigatePage('about');
              }}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white shadow-xl shadow-[#D90429]/20 transition-all cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>View Full Biography Page →</span>
            </button>
          )}
        </div>

        {/* Bio & Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Story Overview Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 glass-card p-8 rounded-3xl border border-[#2C2C2C] flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-heading text-white flex items-center gap-3">
                <span>The Story Behind The Code</span>
                <Sparkles className="w-5 h-5 text-[#EF233C]" />
              </h3>

              <p className="text-[#B8B8B8] leading-relaxed text-sm sm:text-base font-outfit">
                Currently working as a <strong className="text-white">Python Full Stack Developer at FutureBright IT Solution</strong>, I spend my days designing REST APIs, structuring PostgreSQL schemas, implementing stateless JWT authentication, and crafting reactive interfaces with React.js.
              </p>

              <p className="text-[#B8B8B8] leading-relaxed text-sm sm:text-base font-outfit">
                I strongly believe in <span className="text-[#EF233C] font-semibold">Clean Code principles</span>, predictable REST contracts, and comprehensive database indexing.
              </p>
            </div>

            <div className="pt-4 border-t border-[#2C2C2C] flex flex-wrap gap-4 text-xs font-mono text-gray-300">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EF233C]" />
                <span>Django REST Framework</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EF233C]" />
                <span>PostgreSQL Indexing</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#EF233C]" />
                <span>React.js Frontend</span>
              </div>
            </div>
          </motion.div>

          {/* Quick Metrics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                onMouseEnter={playHoverSound}
                className="p-6 rounded-3xl bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] transition-all flex flex-col justify-between group"
              >
                <div className="text-3xl sm:text-4xl font-extrabold font-heading text-white group-hover:text-[#EF233C] transition-colors">
                  {stat.count}
                </div>
                <div>
                  <div className="text-xs font-mono text-white font-bold mt-2">
                    {stat.label}
                  </div>
                  <div className="text-[11px] font-outfit text-gray-400 mt-0.5">
                    {stat.subtext}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Sleek Dark Background Section */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <span className="px-3 py-1 rounded bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold uppercase">
                DEVELOPMENT PHILOSOPHY
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Quality Software Through Discipline & Clear Architecture
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit">
                I prioritize maintainable codebases, zero tech debt, secure authentication workflows, and high test coverage.
              </p>
            </div>

            {onNavigatePage && (
              <button
                onClick={() => {
                  playClickSound();
                  onNavigatePage('about');
                }}
                onMouseEnter={playHoverSound}
                className="px-6 py-3 bg-[#191919] hover:bg-[#EF233C] border border-[#2C2C2C] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shrink-0 cursor-pointer"
              >
                Read Full Biography →
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
