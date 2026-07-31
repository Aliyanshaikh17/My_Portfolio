import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code, Terminal, CheckCircle2, Cpu, Database, Server, Shield, Layers, Copy, Check } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';
import { playClickSound, playHoverSound } from '../../utils/sound';

interface SkillsPageProps {
  onNavigateHome: () => void;
}

export const SkillsPage: React.FC<SkillsPageProps> = ({ onNavigateHome }) => {
  const [activeTab, setActiveTab] = useState<string>(SKILL_CATEGORIES[0].id);
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);

  const selectedCategory = SKILL_CATEGORIES.find(c => c.id === activeTab) || SKILL_CATEGORIES[0];

  const handleCopyCode = (code: string, idx: number) => {
    playClickSound();
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(idx);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="Technical Skills"
        badge="Languages, Frameworks & Infrastructure"
        subtitle="Comprehensive breakdown of Python backend expertise, Django REST Framework, database tuning, and frontend React integrations."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        
        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pb-6 border-b border-[#2C2C2C]">
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                playClickSound();
                setActiveTab(cat.id);
              }}
              onMouseEnter={playHoverSound}
              className={`px-5 py-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-[#D90429] text-white shadow-lg shadow-[#D90429]/25'
                  : 'bg-[#141414] text-[#B8B8B8] border border-[#2C2C2C] hover:text-white hover:border-[#EF233C]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Selected Category Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {selectedCategory.skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-8 space-y-4 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg font-heading"
                    style={{ backgroundColor: `${skill.color}20`, border: `1px solid ${skill.color}50` }}
                  >
                    <Code className="w-5 h-5" style={{ color: skill.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading text-white">{skill.name}</h3>
                    <p className="text-xs font-mono text-[#EF233C]">{skill.experienceYears} Experience</p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xl font-bold font-mono text-white">{skill.level}%</span>
                  <p className="text-[10px] font-mono text-gray-400 uppercase">Proficiency</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-[#191919] rounded-full overflow-hidden border border-[#2C2C2C]">
                <div
                  className="h-full bg-gradient-to-r from-[#D90429] to-[#EF233C] rounded-full"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p className="text-xs sm:text-sm text-[#B8B8B8] font-outfit leading-relaxed">
                {skill.description}
              </p>

              {/* Code Snippet Example if available */}
              {skill.codeExample && (
                <div className="mt-4 pt-4 border-t border-[#2C2C2C]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Production Snippet Example</span>
                    <button
                      onClick={() => handleCopyCode(skill.codeExample!, idx)}
                      className="text-[10px] font-mono text-[#EF233C] hover:underline flex items-center gap-1"
                    >
                      {copiedCodeIndex === idx ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCodeIndex === idx ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="p-3 bg-[#080808] border border-[#2C2C2C] rounded-xl text-[11px] font-mono text-emerald-400 overflow-x-auto">
                    <code>{skill.codeExample}</code>
                  </pre>
                </div>
              )}
            </motion.div>
          ))}
        </div>



      </div>
    </div>
  );
};
