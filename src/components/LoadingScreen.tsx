import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Code2, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [taglineIndex, setTaglineIndex] = useState(0);

  const taglines = [
    'Initializing Python Environment...',
    'Loading Django REST Architecture...',
    'Connecting PostgreSQL Relational Layer...',
    'Rendering Modern React Components...',
    'Optimizing Query & Latency Protocols...'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => onComplete(), 600);
          return 100;
        }
        const next = prev + Math.floor(Math.random() * 8) + 3;
        return next > 100 ? 100 : next;
      });
    }, 60);

    const taglineTimer = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % taglines.length);
    }, 500);

    return () => {
      clearInterval(timer);
      clearInterval(taglineTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-[#080808] flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden"
      exit={{
        y: '-100%',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#191919_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D90429]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header */}
      <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#B8B8B8] tracking-widest uppercase">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-[#EF233C]" />
          <span>PORTFOLIO_SYSTEM_OS_v2.6</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#EF233C] animate-ping" />
          <span>NASHIK, MH, INDIA</span>
        </div>
      </div>

      {/* Center Main Content */}
      <div className="relative z-10 my-auto text-center max-w-2xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>FULL STACK PYTHON DEVELOPER</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white tracking-tight mb-4"
        >
          Aliyan <span className="text-[#EF233C]">Shaikh</span>
        </motion.h1>

        <p className="text-[#B8B8B8] text-base md:text-lg font-outfit mb-8 max-w-lg mx-auto">
          Crafting High-Performance Backends & Modern Web Products
        </p>

        {/* Progress Display */}
        <div className="space-y-3 max-w-md mx-auto">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-[#B8B8B8] flex items-center gap-2">
              <Code2 className="w-3.5 h-3.5 text-[#EF233C]" />
              {taglines[taglineIndex]}
            </span>
            <span className="text-white font-bold text-sm">{progress}%</span>
          </div>

          {/* Progress Bar Container */}
          <div className="h-2 w-full bg-[#191919] rounded-full overflow-hidden border border-[#2C2C2C] p-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-[#D90429] to-[#EF233C] rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="relative z-10 flex justify-between items-end text-xs font-mono text-[#B8B8B8]">
        <div>
          <span className="block text-gray-500">DEVELOPER EXPERIENCE</span>
          <span className="text-white font-medium">Django • DRF • React • PostgreSQL</span>
        </div>
        <div className="text-right">
          <span className="block text-gray-500">SYSTEM STATUS</span>
          <span className="text-[#EF233C] font-medium">BOOTING...</span>
        </div>
      </div>
    </motion.div>
  );
};
