import React from 'react';
import { motion } from 'motion/react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';

import { PageKey } from '../types';

interface FooterProps {
  onNavigatePage?: (page: PageKey) => void;
  onOpenTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePage, onOpenTerminal }) => {
  const scrollToTop = () => {
    playClickSound();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#080808] text-white border-t border-[#2C2C2C] overflow-hidden pt-16 pb-12">
      {/* Background Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-[#D90429]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Gradient Divider */}
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-[#EF233C] to-transparent mb-12 opacity-70" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          
          {/* Left Large Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold font-heading tracking-tight">
              ALIYAN <span className="text-[#EF233C]">SHAIKH</span>
            </h2>
            <p className="text-xs font-mono text-[#EF233C]">
              FULL STACK PYTHON DEVELOPER • DJANGO REST ARCHITECT
            </p>

            <blockquote className="text-sm text-[#B8B8B8] italic max-w-md font-outfit border-l-2 border-[#D90429] pl-4 py-1">
              "Great software isn't written by chance. It's crafted with passion."
            </blockquote>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3 font-outfit text-xs">
            <span className="font-mono text-gray-400 uppercase tracking-wider block mb-2">
              NAVIGATION:
            </span>
            <div className="flex flex-col space-y-2 text-[#B8B8B8]">
              <button
                onClick={() => {
                  playClickSound();
                  if (onNavigatePage) onNavigatePage('about');
                }}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                About Journey
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  if (onNavigatePage) onNavigatePage('experience');
                }}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Experience Timeline
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  if (onNavigatePage) onNavigatePage('skills');
                }}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Tech Capabilities
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  if (onNavigatePage) onNavigatePage('projects');
                }}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Featured Projects
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  if (onNavigatePage) onNavigatePage('services');
                }}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Services
              </button>
              <button onClick={() => { playClickSound(); onOpenTerminal(); }} className="text-left hover:text-[#EF233C] transition-colors flex items-center gap-1.5 font-mono cursor-pointer">
                <Terminal className="w-3.5 h-3.5" /> API Terminal
              </button>
            </div>
          </div>

          {/* Right Socials & Back to Top */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between space-y-6">
            <div className="flex items-center space-x-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="p-3 rounded-xl bg-[#111111] border border-[#2C2C2C] text-[#B8B8B8] hover:text-white hover:border-[#EF233C] transition-colors"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="p-3 rounded-xl bg-[#111111] border border-[#2C2C2C] text-[#B8B8B8] hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="p-3 rounded-xl bg-[#111111] border border-[#2C2C2C] text-[#B8B8B8] hover:text-[#EF233C] hover:border-[#EF233C] transition-colors"
                title="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Back to Top Floating Trigger */}
            <button
              onClick={scrollToTop}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#191919] hover:bg-[#EF233C] border border-[#2C2C2C] text-xs font-mono text-white transition-all group"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
