import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Menu, X, FileText, Send, Terminal, Home, Sparkles } from 'lucide-react';
import { toggleSound, isSoundEnabled, playClickSound, playHoverSound } from '../utils/sound';
import { PageKey } from '../types';

interface NavbarProps {
  currentPage: PageKey;
  onNavigatePage: (page: PageKey) => void;
  onOpenResume: () => void;
  onOpenHireMe: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigatePage,
  onOpenResume,
  onOpenHireMe,
  onOpenTerminal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
    if (newState) playClickSound();
  };

  const navLinks: { name: string; key: PageKey }[] = [
    { name: 'Home', key: 'home' },
    { name: 'About', key: 'about' },
    { name: 'Experience', key: 'experience' },
    { name: 'Skills', key: 'skills' },
    { name: 'Projects', key: 'projects' },
    { name: 'Services', key: 'services' },
    { name: 'Education', key: 'education' },
    { name: 'Contact', key: 'contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#2C2C2C] py-3 shadow-2xl'
        : 'bg-transparent py-4'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

        {/* Brand Name & Title */}
        <button
          onClick={() => {
            playClickSound();
            onNavigatePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onMouseEnter={playHoverSound}
          className="flex flex-col group cursor-pointer text-left"
        >
          <span className="font-heading font-bold text-lg text-white tracking-tight group-hover:text-[#EF233C] transition-colors whitespace-nowrap">
            Aliyan Shaikh
          </span>
          <span className="text-[7px] font-mono text-[#B8B8B8] tracking-widest uppercase font-medium">
            Full Stack Developer
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-1 glass-card px-3 py-1.5 rounded-full border border-[#2C2C2C]">
          {navLinks.map((link) => {
            const isActive = currentPage === link.key;
            return (
              <button
                key={link.key}
                onClick={() => {
                  playClickSound();
                  onNavigatePage(link.key);
                  if (link.key === 'home') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                onMouseEnter={playHoverSound}
                className={`px-3.5 py-1.5 text-xs font-mono font-medium rounded-full transition-all cursor-pointer ${isActive
                  ? 'bg-[#D90429] text-white font-bold shadow-md shadow-[#D90429]/30'
                  : 'text-[#B8B8B8] hover:text-white hover:bg-[#191919]'
                  }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Status Indicator Pill */}
          <div className="hidden xl:flex items-center space-x-2 px-3 py-1 rounded-full bg-[#191919] border border-[#2C2C2C] text-[11px] font-mono text-gray-300">
            <span className="w-2 h-2 rounded-full bg-[#EF233C] animate-pulse" />
            <span>Available for Hire</span>
          </div>

          {/* Interactive API Terminal Trigger */}
          <div className="relative">
            <div className="absolute -inset-0.5 bg-[#EF233C] rounded-xl blur opacity-75 animate-pulse pointer-events-none" />
            <button
              onClick={() => {
                playClickSound();
                onOpenTerminal();
              }}
              onMouseEnter={playHoverSound}
              title="Open Interactive API Terminal"
              className="relative p-2.5 rounded-xl bg-[#191919] border-2 border-[#EF233C] text-[#EF233C] hover:bg-[#EF233C] hover:text-white transition-all shadow-lg shadow-[#EF233C]/40 cursor-pointer animate-pulse"
            >
              <Terminal className="w-4 h-4" />
            </button>
          </div>

          {/* Audio FX Toggle */}
          <button
            onClick={handleSoundToggle}
            onMouseEnter={playHoverSound}
            title={soundOn ? 'Disable Sound FX' : 'Enable Sound FX'}
            className="p-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-[#B8B8B8] hover:text-[#EF233C] hover:border-[#EF233C] transition-colors cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#EF233C]" /> : <VolumeX className="w-4 h-4 text-gray-500" />}
          </button>

          {/* Resume Modal Trigger */}
          <button
            onClick={() => {
              playClickSound();
              onOpenResume();
            }}
            onMouseEnter={playHoverSound}
            className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-[#191919] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-mono font-medium text-white transition-all hover:bg-[#202020] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#EF233C]" />
            <span>Resume</span>
          </button>

          {/* Hire Me Button */}
          <button
            onClick={() => {
              playClickSound();
              onOpenHireMe();
            }}
            onMouseEnter={playHoverSound}
            className="flex items-center space-x-2 px-5 py-2 border border-[#D90429] text-white bg-[#D90429]/15 rounded-full hover:bg-[#D90429] text-xs font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_20px_rgba(217,4,41,0.4)] cursor-pointer active:scale-95"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={handleSoundToggle}
            className="p-2 rounded-lg bg-[#191919] border border-[#2C2C2C] text-[#B8B8B8]"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#EF233C]" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              playClickSound();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="p-2 rounded-lg bg-[#191919] border border-[#2C2C2C] text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#080808]/98 border-b border-[#2C2C2C] backdrop-blur-xl px-4 py-6"
          >
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => {
                    playClickSound();
                    setMobileMenuOpen(false);
                    onNavigatePage(link.key);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`text-left px-4 py-2.5 rounded-xl border text-xs font-mono font-medium transition-all ${currentPage === link.key
                    ? 'bg-[#D90429] text-white font-bold border-[#D90429]'
                    : 'bg-[#191919] border-[#2C2C2C] text-white hover:border-[#EF233C]'
                    }`}
                >
                  {link.name} Page
                </button>
              ))}

              <div className="pt-2 flex flex-col space-y-2">
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-[#EF233C] rounded-xl blur opacity-75 animate-pulse pointer-events-none" />
                  <button
                    onClick={() => {
                      playClickSound();
                      setMobileMenuOpen(false);
                      onOpenTerminal();
                    }}
                    className="relative w-full flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#191919] border-2 border-[#EF233C] text-xs font-mono font-bold text-[#EF233C] shadow-lg shadow-[#EF233C]/40 animate-pulse"
                  >
                    <Terminal className="w-4 h-4" />
                    <span>API Terminal</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-xs font-mono font-medium text-white"
                >
                  <FileText className="w-4 h-4 text-[#EF233C]" />
                  <span>View Resume</span>
                </button>

                <button
                  onClick={() => {
                    playClickSound();
                    setMobileMenuOpen(false);
                    onOpenHireMe();
                  }}
                  className="flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#D90429] text-xs font-mono font-bold text-white"
                >
                  <Send className="w-4 h-4" />
                  <span>Hire Me</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
