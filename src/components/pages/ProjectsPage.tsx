import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, ExternalLink, Github, Code, CheckCircle, Cpu, Layers, Sparkles, Filter, ChevronRight } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';
import { Project } from '../../types';
import { playClickSound, playHoverSound } from '../../utils/sound';

interface ProjectsPageProps {
  onNavigateHome: () => void;
  onOpenProjectDetail: (project: Project) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigateHome, onOpenProjectDetail }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(PROJECTS.map(p => p.category)))];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="Production Projects"
        badge="Live Work & Software Portfolio"
        subtitle="Full stack web applications, SaaS platforms, and backend REST APIs built with Python, Django, React, and PostgreSQL."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#2C2C2C]">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-[#EF233C] mr-2" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playClickSound();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={playHoverSound}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D90429] text-white font-bold shadow-lg shadow-[#D90429]/25'
                    : 'bg-[#141414] text-[#B8B8B8] border border-[#2C2C2C] hover:text-white hover:border-[#EF233C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-[#B8B8B8]">
            Showing {filteredProjects.length} Systems
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative h-64 overflow-hidden bg-white flex items-center justify-center p-4">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#080808]/90 backdrop-blur-md border border-[#2C2C2C] text-[10px] font-mono font-bold text-[#EF233C] uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>


                </div>

                {/* Content Details */}
                <div className="p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold font-heading text-white group-hover:text-[#EF233C] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-[#EF233C] mt-1 font-semibold">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#B8B8B8] font-outfit line-clamp-3 leading-relaxed">
                    {project.problem}
                  </p>

                  <div>
                    <h4 className="text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-2">
                      Architecture & Tech Stack:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-[#191919] border border-[#2C2C2C] text-[11px] font-mono text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Action */}
              {project.liveUrl && (
                <div className="p-8 pt-0 flex items-center justify-end border-t border-[#2C2C2C]/60 mt-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClickSound}
                    className="px-5 py-2.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-white text-xs font-mono font-bold flex items-center gap-2 transition-all shadow-md shadow-[#D90429]/20"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Sleek Dark Highlights Box */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl mt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="px-3 py-1 bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold rounded">
                ENTERPRISE STANDARDS
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                Need a Custom Backend or Full Stack Project?
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit max-w-2xl">
                I build clean, maintainable systems with Django REST Framework, JWT stateless security, PostgreSQL databases, and modern React interfaces.
              </p>
            </div>

            <button
              onClick={() => {
                playClickSound();
                onNavigateHome();
              }}
              onMouseEnter={playHoverSound}
              className="px-8 py-3.5 bg-[#D90429] hover:bg-[#EF233C] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all shrink-0 cursor-pointer"
            >
              Discuss Your Application
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
