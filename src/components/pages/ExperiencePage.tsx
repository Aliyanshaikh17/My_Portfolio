import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, Zap, Code, ExternalLink, ArrowRight, Layers } from 'lucide-react';
import { EXPERIENCE_LIST, PERSONAL_INFO } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';
import { playClickSound, playHoverSound } from '../../utils/sound';

interface ExperiencePageProps {
  onNavigateHome: () => void;
  onOpenHireMe: () => void;
}

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ onNavigateHome, onOpenHireMe }) => {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="Experience"
        badge="Career & Development History"
        subtitle="Detailed breakdown of backend My roles, REST API microservice architectures, and high-impact contributions."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Main Experience Cards */}
        <div className="space-y-12">
          {EXPERIENCE_LIST.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D90429] via-[#EF233C] to-transparent" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Overview Column */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C]">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span className="font-bold">{exp.type}</span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
                      {exp.role}
                    </h2>
                    <h3 className="text-lg font-bold font-heading text-[#EF233C] mt-1">
                      {exp.company}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#B8B8B8]">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#EF233C]" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#EF233C]" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <p className="text-sm font-outfit text-[#B8B8B8] leading-relaxed">
                    {exp.description}
                  </p>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">
                      Technologies & Tools Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Details & Responsibilities Column */}
                <div className="lg:col-span-7 space-y-6">
                  <h4 className="text-base font-bold font-heading text-white flex items-center gap-2 pb-2 border-b border-[#2C2C2C]">
                    <Code className="w-4 h-4 text-[#EF233C]" />
                    Key Core Responsibilities & Deliverables
                  </h4>

                  <ul className="space-y-4">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start space-x-3.5 text-xs sm:text-sm text-gray-200 font-outfit leading-relaxed p-4 rounded-xl bg-[#141414] border border-[#2C2C2C] hover:border-[#EF233C]/50 transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-[#EF233C] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>


                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Sleek Dark Highlights Section */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="max-w-3xl space-y-4">
            <span className="px-3 py-1 rounded-md bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold uppercase tracking-wider">
              CAREER EXCELLENCE SUMMARY
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold font-heading text-white">
              Proven Track Record in Production Systems
            </h3>
            <p className="text-sm sm:text-base text-[#B8B8B8] font-outfit leading-relaxed">
              I have hands-on experience building real-world projects across both backend and full-stack roles — architecting REST API backends with Django, and delivering complete full-stack solutions integrating React.js frontends with production-ready systems.
            </p>

            <div className="pt-6">
              <button
                onClick={() => {
                  playClickSound();
                  onOpenHireMe();
                }}
                onMouseEnter={playHoverSound}
                className="flex items-center space-x-2 px-8 py-3.5 bg-[#D90429] text-white font-bold font-mono text-xs uppercase tracking-wider rounded-xl shadow-lg hover:bg-[#EF233C] transition-all cursor-pointer"
              >
                <span>Hire Aliyan For Your Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
