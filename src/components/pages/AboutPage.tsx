import React from 'react';
import { motion } from 'motion/react';
import { User, MapPin, Mail, Phone, Github, Linkedin, Award, Heart, ShieldCheck, Terminal, Code } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';
import { playClickSound, playHoverSound } from '../../utils/sound';
import { HeroLaptop3D } from '../HeroLaptop3D';

interface AboutPageProps {
  onNavigateHome: () => void;
  onOpenHireMe: () => void;
  onOpenResume: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateHome, onOpenHireMe, onOpenResume }) => {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="About"
        badge="Full Stack Developer Biography"
        subtitle="Exploring the developer journey, core development principles, and passion for building high-performance web systems."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Main Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* 3D Laptop Model Column */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <HeroLaptop3D />
          </div>

          {/* Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#EF233C] uppercase tracking-widest font-bold">
                WHO I AM & WHAT DRIVES ME
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white">
                Architecting Reliable Backend Solutions
              </h2>
            </div>

            <p className="text-[#B8B8B8] text-base sm:text-lg font-outfit leading-relaxed font-light">
              {PERSONAL_INFO.bio}
            </p>

            <p className="text-[#B8B8B8] text-sm sm:text-base font-outfit leading-relaxed font-light">
              {PERSONAL_INFO.journey}
            </p>

            {/* Quick Specs List */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#2C2C2C]">
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Location</span>
                <p className="text-xs font-bold font-mono text-white mt-0.5">{PERSONAL_INFO.location}</p>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Current Role</span>
                <p className="text-xs font-bold font-mono text-white mt-0.5">{PERSONAL_INFO.role}</p>
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Availability</span>
                <p className="text-xs font-bold font-mono text-[#EF233C] mt-0.5">{PERSONAL_INFO.status}</p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  playClickSound();
                  onOpenHireMe();
                }}
                onMouseEnter={playHoverSound}
                className="px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-bold font-mono text-white shadow-xl transition-all cursor-pointer"
              >
                Hire Me Now
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  onOpenResume();
                }}
                onMouseEnter={playHoverSound}
                className="px-6 py-3.5 rounded-xl bg-[#191919] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-bold font-mono text-white transition-all cursor-pointer"
              >
                Download Resume
              </button>
            </div>
          </div>

        </div>

        {/* Sleek Dark Section */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-4xl font-bold font-heading text-white">
              The Four Pillars of My Work Process
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
              <div className="p-5 bg-[#161616] rounded-2xl border border-[#2C2C2C]">
                <span className="text-2xl font-black font-heading text-[#EF233C]">01</span>
                <h4 className="text-sm font-bold font-heading text-white mt-2">Clean Architecture</h4>
                <p className="text-xs text-[#B8B8B8] font-outfit mt-1">Clean, modular Django architecture with strict separation of concerns.</p>
              </div>

              <div className="p-5 bg-[#161616] rounded-2xl border border-[#2C2C2C]">
                <span className="text-2xl font-black font-heading text-[#EF233C]">02</span>
                <h4 className="text-sm font-bold font-heading text-white mt-2">Powerful Backends</h4>
                <p className="text-xs text-[#B8B8B8] font-outfit mt-1">Writing robust RESTful APIs to build scalable, powerful backend systems.</p>
              </div>

              <div className="p-5 bg-[#161616] rounded-2xl border border-[#2C2C2C]">
                <span className="text-2xl font-black font-heading text-[#EF233C]">03</span>
                <h4 className="text-sm font-bold font-heading text-white mt-2">Modern Frontends</h4>
                <p className="text-xs text-[#B8B8B8] font-outfit mt-1">Crafting responsive, dynamic user interfaces using React.js.</p>
              </div>

              <div className="p-5 bg-[#161616] rounded-2xl border border-[#2C2C2C]">
                <span className="text-2xl font-black font-heading text-[#EF233C]">04</span>
                <h4 className="text-sm font-bold font-heading text-white mt-2">Cloud Deployment</h4>
                <p className="text-xs text-[#B8B8B8] font-outfit mt-1">Deploying and scaling applications on cloud platforms like AWS.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
