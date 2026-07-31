import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FolderGit2, ExternalLink, Github, Smartphone, Laptop, Sparkles, Layers, ShieldCheck, CheckCircle, ArrowRight, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project, PageKey } from '../types';
import { playClickSound, playHoverSound } from '../utils/sound';

interface ProjectsProps {
  onNavigatePage?: (page: PageKey) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onNavigatePage }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  React.useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);
  const [deviceMode, setDeviceMode] = useState<Record<string, 'laptop' | 'mobile'>>({
    'orbit-recruitment': 'laptop',
    'rangkarigari-booking': 'laptop',
  });

  const featuredProjects = PROJECTS;

  const toggleDevice = (id: string, mode: 'laptop' | 'mobile') => {
    playClickSound();
    setDeviceMode((prev) => ({ ...prev, [id]: mode }));
  };

  return (
    <section id="projects" className="py-20 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>FEATURED PRODUCTION PRODUCTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
              Handcrafted Web Platforms
            </h2>
            <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
              Selected production applications built with Python, Django REST Framework, PostgreSQL, and modern React interfaces.
            </p>
          </div>

          {onNavigatePage && (
            <button
              onClick={() => {
                playClickSound();
                onNavigatePage('projects');
              }}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white shadow-xl shadow-[#D90429]/20 transition-all cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>Explore All Projects ({PROJECTS.length}) →</span>
            </button>
          )}
        </div>

        {/* Featured Projects Showcase Stack */}
        <div className="space-y-12">
          {featuredProjects.map((proj, idx) => {
            const currentMode = deviceMode[proj.id] || 'laptop';
            const isMobile = currentMode === 'mobile';

            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="glass-card rounded-3xl border border-[#2C2C2C] hover:border-[#EF233C]/60 transition-all duration-500 overflow-hidden group shadow-2xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 items-center">
                  
                  {/* Left Mockup View Column with Device Toggle */}
                  <div className="lg:col-span-7 flex flex-col space-y-4">
                    
                    {/* Device Selector Controls */}
                    <div className="flex items-center justify-between pb-3 border-b border-[#2C2C2C]">
                      <span className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-[#EF233C]" />
                        {proj.category}
                      </span>

                      <div className="flex items-center space-x-1 bg-[#111111] p-1 rounded-xl border border-[#2C2C2C]">
                        <button
                          onClick={() => toggleDevice(proj.id, 'laptop')}
                          onMouseEnter={playHoverSound}
                          className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                            !isMobile ? 'bg-[#D90429] text-white font-bold' : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <Laptop className="w-3.5 h-3.5" />
                          <span>Laptop</span>
                        </button>
                        <button
                          onClick={() => toggleDevice(proj.id, 'mobile')}
                          onMouseEnter={playHoverSound}
                          className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors ${
                            isMobile ? 'bg-[#D90429] text-white font-bold' : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Mobile</span>
                        </button>
                      </div>
                    </div>

                    {/* Image Preview Container */}
                    <div className="relative rounded-2xl bg-[#111111] border border-[#2C2C2C] overflow-hidden group/img flex items-center justify-center p-4 min-h-[300px] sm:min-h-[350px]">
                      
                      {!isMobile ? (
                        <div className="w-full h-full relative rounded-xl overflow-hidden shadow-2xl border border-[#2C2C2C] bg-white flex items-center justify-center p-4">
                          <img
                            src={proj.image}
                            alt={proj.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-64 sm:h-72 object-contain transform group-hover/img:scale-105 transition-transform duration-700"
                          />
                        </div>
                      ) : (
                        <div className="w-44 sm:w-52 h-72 sm:h-80 rounded-[28px] border-4 border-[#2C2C2C] overflow-hidden shadow-2xl bg-white relative flex items-center justify-center p-3">
                          <img
                            src={proj.mobileImage || proj.image}
                            alt={`${proj.title} Mobile`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}

                      <div className="absolute bottom-4 left-4 glass-card px-3 py-1.5 rounded-xl text-xs font-mono text-white border border-[#2C2C2C]">
                        {proj.title} • {isMobile ? 'Mobile View' : 'Web Dashboard'}
                      </div>
                    </div>

                  </div>

                  {/* Right Project Details Column */}
                  <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                    <div>
                      <span className="text-xs font-mono text-[#EF233C] uppercase tracking-widest block mb-2">
                        {proj.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white group-hover:text-[#EF233C] transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-sm font-medium text-gray-300 mt-1 font-outfit">
                        {proj.tagline}
                      </p>

                      <p className="text-xs text-[#B8B8B8] mt-3 leading-relaxed font-outfit">
                        {proj.solution}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                        TECH ARCHITECTURE:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {proj.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#111111] border border-[#2C2C2C] text-xs font-mono text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {proj.liveUrl && (
                      <div className="pt-4 border-t border-[#2C2C2C] flex items-center justify-end">
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={playHoverSound}
                          onClick={playClickSound}
                          className="px-5 py-2.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-white transition-all flex items-center space-x-2 text-xs font-mono font-bold shadow-lg shadow-[#D90429]/20"
                          title="Visit Live Site"
                        >
                          <span>Visit Live Site</span>
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    )}

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sleek Dark Highlight Section */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold uppercase">
                PRODUCT ARCHITECTURE STANDARDS
              </span>
              <h3 className="text-2xl font-bold font-heading text-white">
                Full Stack Web Development & Scalable REST Design
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit">
                Explore all projects including SaaS analytics platforms, service booking engines, and HR recruitment systems.
              </p>
            </div>

            {onNavigatePage && (
              <button
                onClick={() => {
                  playClickSound();
                  onNavigatePage('projects');
                }}
                onMouseEnter={playHoverSound}
                className="px-6 py-3 bg-[#191919] hover:bg-[#EF233C] border border-[#2C2C2C] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shrink-0 cursor-pointer"
              >
                View Full Projects Gallery →
              </button>
            )}
          </div>
        </div>

        {/* Project Modal Spec Drawer */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[999] bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-hidden"
              onClick={() => setSelectedProject(null)}
              data-lenis-prevent
            >
              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-10 max-w-3xl w-full max-h-[88vh] flex flex-col my-auto shadow-2xl relative text-white overflow-y-auto touch-pan-y"
                data-lenis-prevent
              >
                <button
                  onClick={() => {
                    playClickSound();
                    setSelectedProject(null);
                  }}
                  className="absolute top-6 right-6 p-2 rounded-xl bg-[#191919] text-gray-400 hover:text-white hover:border-[#EF233C] border border-[#2C2C2C]"
                >
                  <X className="w-5 h-5" />
                </button>

                <span className="text-xs font-mono text-[#EF233C] uppercase tracking-widest block mb-2">
                  FULL ARCHITECTURE & SOLUTION SPEC
                </span>

                <h3 className="text-3xl font-bold font-heading text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-sm font-outfit text-gray-300 mt-1">
                  {selectedProject.tagline}
                </p>

                <div className="mt-6 space-y-6 text-xs sm:text-sm font-outfit text-[#B8B8B8]">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#191919] border border-[#2C2C2C]">
                      <h4 className="font-bold text-white font-heading text-sm mb-1.5 text-[#EF233C]">
                        Problem Statement
                      </h4>
                      <p className="leading-relaxed">{selectedProject.problem}</p>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#191919] border border-[#2C2C2C]">
                      <h4 className="font-bold text-white font-heading text-sm mb-1.5 text-emerald-400">
                        Developed Solution
                      </h4>
                      <p className="leading-relaxed">{selectedProject.solution}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-white font-heading text-sm mb-2 uppercase font-mono">
                      Backend & System Architecture
                    </h4>
                    <div className="p-4 rounded-2xl bg-[#080808] border border-[#2C2C2C] font-mono text-xs text-gray-300 leading-relaxed">
                      {selectedProject.architecture}
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2C2C2C] flex justify-end space-x-3">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-white hover:border-[#EF233C]"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub Code</span>
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#D90429] text-xs font-mono font-bold text-white cursor-pointer"
                  >
                    Close Spec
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
