import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Download, Send, Github, Linkedin, Mail, Sparkles, MapPin, ArrowRight, Code, ShieldCheck } from 'lucide-react';
import { SiPython, SiDjango, SiReact, SiPostgresql, SiGit, SiJsonwebtokens } from 'react-icons/si';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';
import { HeroLaptop3D } from './HeroLaptop3D';

interface HeroProps {
  onOpenResume: () => void;
  onOpenHireMe: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenHireMe }) => {
  const [typingIndex, setTypingIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    'Full Stack Developer',
    'Freelancer'
  ];

  useEffect(() => {
    const handleTyping = () => {
      const fullText = titles[typingIndex];
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTypingIndex((prev) => (prev + 1) % titles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? 40 : 80);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, typingIndex]);

  const floatingBadges = [
    { name: 'Python', icon: SiPython, color: '#3776AB', pos: 'top-2 -left-4 sm:-left-8' },
    { name: 'Django', icon: SiDjango, color: '#092E20', pos: 'top-1/4 -right-4 sm:-right-8' },
    { name: 'React', icon: SiReact, color: '#61DAFB', pos: 'bottom-1/3 -left-6 sm:-left-10' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', pos: 'bottom-4 right-0' },
    { name: 'REST API', icon: Code, color: '#EF233C', pos: 'top-12 right-12' },
    { name: 'JWT Auth', icon: SiJsonwebtokens, color: '#FFFFFF', pos: 'bottom-12 left-4' },
    { name: 'Git', icon: SiGit, color: '#F05032', pos: '-top-6 right-1/3' },
  ];

  return (
    <section className="relative min-h-screen pt-28 pb-0 flex flex-col justify-between overflow-hidden bg-[#080808]">
      {/* Immersive UI Background Atmospheric Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#D90429] opacity-10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#EF233C] opacity-5 blur-[110px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#191919_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Narrative & Action Intro */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col space-y-6 text-left"
          >
            {/* Status Eyebrow Badge */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-block py-1.5 px-3.5 bg-[#191919] border border-[#2C2C2C] rounded-md text-[#EF233C] text-xs font-mono font-bold uppercase tracking-widest">
                FULL STACK PYTHON ARCHITECT
              </div>
              
              <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md bg-[#111111] border border-[#2C2C2C] text-xs font-mono text-[#B8B8B8]">
                <MapPin className="w-3.5 h-3.5 text-[#EF233C]" />
                <span>Nashik, India</span>
              </div>
            </div>

            {/* Main Title - Immersive UI Style */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl xl:text-[76px] leading-[0.9] font-black tracking-tight text-white uppercase font-heading">
                BUILDING <span className="text-[#D90429]">SCALABLE</span><br/>
                DIGITAL EXPERIENCES.
              </h1>
            </div>

            {/* Animated Typing Subtitle */}
            <div className="h-10 flex items-center">
              <p className="text-lg sm:text-2xl font-mono text-[#F3F4F6] font-semibold flex items-center drop-shadow-[0_0_14px_rgba(255,255,255,0.4)]">
                <span>{currentText}</span>
                <span className="w-0.5 h-6 bg-[#EF233C] ml-1 animate-pulse" />
              </p>
            </div>

            {/* Human Written Narrative Summary */}
            <p className="text-[#B8B8B8] text-base sm:text-lg max-w-2xl font-light leading-relaxed font-outfit">
              I craft robust backend architectures and elegant user interfaces. 
              Currently building RESTful API systems with <span className="text-white font-medium">Django REST Framework</span>, 
              stateless <span className="text-white font-medium">JWT security</span>, and high-performance <span className="text-white font-medium">PostgreSQL</span> databases at FutureBright IT Solution.
            </p>

            {/* CTA Buttons with Immersive UI Glows */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  playClickSound();
                  onOpenHireMe();
                }}
                onMouseEnter={playHoverSound}
                className="flex items-center space-x-2.5 px-8 py-4 bg-[#D90429] text-white font-bold rounded-lg shadow-[0_0_20px_rgba(217,4,41,0.3)] hover:shadow-[0_0_30px_rgba(217,4,41,0.5)] transition-all cursor-pointer active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Hire Me Now</span>
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  onOpenResume();
                }}
                onMouseEnter={playHoverSound}
                className="flex items-center space-x-2.5 px-8 py-4 rounded-lg bg-[#191919] hover:bg-[#222222] border border-[#2C2C2C] hover:border-[#EF233C] text-sm font-semibold text-white transition-all cursor-pointer active:scale-95"
              >
                <Download className="w-4 h-4 text-[#EF233C]" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                onMouseEnter={playHoverSound}
                onClick={playClickSound}
                className="flex items-center space-x-2 px-6 py-4 rounded-lg bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] text-sm font-medium text-[#B8B8B8] hover:text-white transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Contact</span>
              </a>
            </div>

            {/* Social Links & Trust Indicators */}
            <div className="pt-4 flex items-center space-x-6 border-t border-[#2C2C2C]/60">
              <span className="text-xs font-mono text-[#B8B8B8] uppercase tracking-wider">Socials:</span>
              <div className="flex items-center space-x-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  className="p-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-[#B8B8B8] hover:text-white hover:border-[#EF233C] transition-colors"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  className="p-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-[#B8B8B8] hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - 3D Laptop Interactive Model */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center relative my-6 lg:my-0"
          >
            <HeroLaptop3D />
          </motion.div>

        </div>
      </div>

      {/* Immersive UI Bottom Grid Metric Info Bar */}
      <div className="w-full border-t border-[#2C2C2C] bg-[#111111]/90 backdrop-blur-md relative z-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <div className="p-5 sm:p-6 border-b sm:border-b-0 sm:border-r border-[#2C2C2C] flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#B8B8B8] mb-1 font-mono">Current Experience</span>
            <span className="text-base sm:text-lg font-bold font-heading text-white">Python Full Stack Developer</span>
            <span className="text-xs text-[#B8B8B8] font-outfit">FutureBright IT Solutions</span>
          </div>

          <div className="p-5 sm:p-6 border-b sm:border-b-0 lg:border-r border-[#2C2C2C] flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#B8B8B8] mb-1 font-mono">Primary Location</span>
            <span className="text-base sm:text-lg font-bold font-heading text-white">Nashik, India</span>
            <span className="text-xs text-[#B8B8B8] font-outfit">Active Remote & On-site</span>
          </div>

          <div className="p-5 sm:p-6 border-b sm:border-b-0 sm:border-r border-[#2C2C2C] flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-widest text-[#B8B8B8] mb-1 font-mono">Education</span>
            <span className="text-base sm:text-lg font-bold font-heading text-white">B.Sc Computer Sci.</span>
            <span className="text-xs text-[#B8B8B8] font-outfit">K.G.D.M College</span>
          </div>

          <div
            onClick={() => {
              playClickSound();
              onOpenHireMe();
            }}
            onMouseEnter={playHoverSound}
            className="p-5 sm:p-6 flex flex-col items-center justify-center group cursor-pointer hover:bg-[#D90429] transition-all duration-300"
          >
            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-white font-mono flex items-center gap-2">
              Start a project <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </span>
            <div className="mt-1.5 w-12 h-0.5 bg-white/60 group-hover:w-28 transition-all duration-300" />
          </div>
        </div>
      </div>
    </section>
  );
};
