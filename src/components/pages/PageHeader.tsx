import React from 'react';
import { ArrowLeft, Home, ChevronRight } from 'lucide-react';
import { playClickSound, playHoverSound } from '../../utils/sound';
import { PageKey } from '../../types';

interface PageHeaderProps {
  title: string;
  badge: string;
  subtitle: string;
  onNavigateHome: () => void;
  onNavigatePage?: (page: PageKey) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  badge,
  subtitle,
  onNavigateHome
}) => {
  return (
    <div className="pt-28 pb-12 bg-gradient-to-b from-[#111111] to-[#080808] border-b border-[#2C2C2C] relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D90429]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#191919_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs font-mono text-[#B8B8B8] mb-6">
          <button
            onClick={() => {
              playClickSound();
              onNavigateHome();
            }}
            onMouseEnter={playHoverSound}
            className="flex items-center space-x-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 text-[#EF233C]" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-white font-medium capitalize">{title} Page</span>
        </div>

        {/* Title & Badge Layout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-block px-3 py-1 bg-[#191919] border border-[#2C2C2C] rounded-md text-[#EF233C] text-xs font-mono font-bold uppercase tracking-wider">
              {badge}
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-heading text-white uppercase tracking-tight">
              {title}
            </h1>
            <p className="text-[#B8B8B8] text-base sm:text-lg font-outfit leading-relaxed">
              {subtitle}
            </p>
          </div>

          <button
            onClick={() => {
              playClickSound();
              onNavigateHome();
            }}
            onMouseEnter={playHoverSound}
            className="self-start md:self-auto flex items-center space-x-2 px-5 py-3 rounded-xl bg-[#191919] hover:bg-[#222222] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-mono text-white transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#EF233C]" />
            <span>Back to Home Overview</span>
          </button>
        </div>

      </div>
    </div>
  );
};
