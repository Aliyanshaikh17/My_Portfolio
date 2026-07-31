import React from 'react';
import { motion } from 'motion/react';
import { Github, Star, GitFork, Code, Terminal, Sparkles, ExternalLink } from 'lucide-react';
import { GITHUB_REPOS, PERSONAL_INFO } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sound';

export const GithubStats: React.FC = () => {
  const languages = [
    { name: 'Python (Django, DRF, Async)', percent: 65, color: '#3776AB' },
    { name: 'JavaScript / React.js', percent: 22, color: '#F7DF1E' },
    { name: 'SQL & PostgreSQL', percent: 8, color: '#4169E1' },
    { name: 'HTML5 & CSS3', percent: 5, color: '#E34F26' },
  ];

  return (
    <section className="py-24 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
            <Github className="w-3.5 h-3.5" />
            <span>OPEN SOURCE & CODING ACTIVITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
            GitHub Profile & Code Repositories
          </h2>
          <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
            A real-time snapshot of my open source repositories, architecture patterns, and language distribution.
          </p>
        </div>

        {/* Animated GitHub Link Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-[#0D0D0D] via-[#141414] to-[#0D0D0D] border border-[#2C2C2C] hover:border-[#EF233C]/60 rounded-3xl p-8 sm:p-12 mb-12 overflow-hidden shadow-2xl group transition-all duration-500"
        >
          {/* Ambient Glow Orbs */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#D90429]/15 rounded-full blur-3xl group-hover:bg-[#D90429]/30 transition-all duration-700 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#EF233C]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Animated Icon Container */}
              <div className="relative shrink-0">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#D90429] to-[#EF233C] rounded-2xl blur opacity-40 group-hover:opacity-100 transition duration-500 animate-pulse" />
                <div className="relative w-16 h-16 rounded-2xl bg-[#161616] border border-[#2C2C2C] group-hover:border-[#EF233C] flex items-center justify-center text-white transition-colors shadow-2xl">
                  <Github className="w-8 h-8 text-[#EF233C] group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C]">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                  <span>@Aliyanshaikh17 on GitHub</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white tracking-tight">
                  Explore My Open-Source Codebases
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] font-outfit max-w-xl">
                  Check out production-ready Django REST API architectures, React full-stack applications, and backend microservice utilities.
                </p>
              </div>
            </div>

            {/* Glowing Action Button */}
            <motion.a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClickSound}
              onMouseEnter={playHoverSound}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-[#D90429] to-[#EF233C] hover:from-[#EF233C] hover:to-[#D90429] text-white font-mono font-bold text-xs sm:text-sm rounded-2xl shadow-xl shadow-[#D90429]/25 transition-all cursor-pointer shrink-0 group/btn overflow-hidden"
            >
              <Github className="w-5 h-5 text-white" />
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </motion.div>

        {/* Grid: Language Distribution + Top Repos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Language Breakdown */}
          <div className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-3xl border border-[#2C2C2C] flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold font-heading text-white flex items-center gap-2 mb-2">
                <Code className="w-5 h-5 text-[#EF233C]" />
                Language Distribution
              </h3>
              <p className="text-xs text-[#B8B8B8] font-outfit mb-6">
                Primary languages across production repositories and backend projects.
              </p>

              <div className="space-y-4">
                {languages.map((lang) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-white font-medium">{lang.name}</span>
                      <span className="text-[#EF233C] font-bold">{lang.percent}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#141414] rounded-full overflow-hidden border border-[#2C2C2C]">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#2C2C2C] text-[11px] font-mono text-gray-400">
              Heavy focus on Python & Django for backend APIs, paired with React for user interfaces.
            </div>
          </div>

          {/* Featured Repositories */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-bold font-heading text-white flex items-center gap-2 mb-4">
              <Terminal className="w-5 h-5 text-[#EF233C]" />
              Top Repositories
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GITHUB_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={`${PERSONAL_INFO.github}/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  className="glass-card p-5 rounded-2xl border border-[#2C2C2C] hover:border-[#EF233C] transition-all duration-300 flex flex-col justify-between group glass-card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold font-mono text-white group-hover:text-[#EF233C] transition-colors truncate">
                        {repo.name}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">
                        {repo.updatedAt}
                      </span>
                    </div>
                    <p className="text-xs text-[#B8B8B8] font-outfit leading-relaxed line-clamp-2">
                      {repo.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#2C2C2C] flex items-center justify-between text-xs font-mono text-gray-400">
                    <div className="flex items-center space-x-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: repo.languageColor }}
                      />
                      <span>{repo.language}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="flex items-center space-x-1 hover:text-white">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        <span>{repo.stars}</span>
                      </span>
                      <span className="flex items-center space-x-1 hover:text-white">
                        <GitFork className="w-3.5 h-3.5" />
                        <span>{repo.forks}</span>
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
