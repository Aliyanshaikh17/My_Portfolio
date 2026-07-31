import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { EDUCATION_LIST } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';

interface EducationPageProps {
  onNavigateHome: () => void;
}

export const EducationPage: React.FC<EducationPageProps> = ({ onNavigateHome }) => {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="Education & Credentials"
        badge="Academic Foundation"
        subtitle="Computer Science academic training, core computer science fundamentals, data structures, and continuous learning."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {EDUCATION_LIST.map((edu) => (
          <div
            key={edu.id}
            className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-8 sm:p-12 space-y-6 relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2C2C2C]">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-[#191919] border border-[#2C2C2C] flex items-center justify-center text-[#EF233C]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-heading text-white">{edu.degree}</h2>
                  <h3 className="text-sm font-mono text-[#EF233C]">{edu.institution}</h3>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-xs font-mono text-[#B8B8B8]">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-[#EF233C]" />
                  <span>{edu.period}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-[#EF233C]" />
                  <span>{edu.location}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Academic Highlights & Curriculum Focus:</h4>
              <ul className="space-y-2">
                {edu.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-[#B8B8B8] font-outfit">
                    <CheckCircle2 className="w-4 h-4 text-[#EF233C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        {/* Sleek Dark Highlight Box */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="space-y-4">
            <span className="px-3 py-1 rounded bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold uppercase">
              COMPUTER SCIENCE CORE
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
              Theoretical Knowledge Applied to Production Code
            </h3>
            <p className="text-sm text-[#B8B8B8] font-outfit leading-relaxed">
              My formal studies in Object-Oriented Design, RDBMS relational algebra, and algorithm efficiency directly inform how I write clean Python and structure Django REST databases today.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
