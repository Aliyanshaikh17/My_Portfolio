import React from 'react';
import { motion } from 'motion/react';
import { Globe, Layers, Server, Layout, Link as LinkIcon, Rocket, Lock, CreditCard, CheckCircle2, Sparkles, Send, MessageSquare } from 'lucide-react';
import { SERVICES } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';
import { playClickSound, playHoverSound } from '../../utils/sound';

interface ServicesPageProps {
  onNavigateHome: () => void;
  onOpenHireMe: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigateHome, onOpenHireMe }) => {
  const iconMap: Record<string, React.ElementType> = {
    Globe,
    Layers,
    Server,
    Layout,
    Link: LinkIcon,
    Rocket,
    Lock,
    CreditCard,
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="Services & Solutions"
        badge="What I Deliver"
        subtitle="End-to-end web development, full stack development, Python & Django backends, responsive frontend UI, and API integrations."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((srv, idx) => {
            const IconComponent = iconMap[srv.icon] || Server;

            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-8 space-y-6 relative overflow-hidden flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#191919] border border-[#2C2C2C] flex items-center justify-center text-[#EF233C]">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-white">{srv.title}</h3>
                  <p className="text-sm font-outfit text-[#B8B8B8] leading-relaxed">{srv.description}</p>

                  <div className="pt-2 space-y-2">
                    <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider">Key Deliverables Included:</h4>
                    <ul className="space-y-1.5">
                      {srv.deliverables.map((item, i) => (
                        <li key={i} className="flex items-center space-x-2 text-xs font-outfit text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#EF233C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#2C2C2C]">
                  <button
                    onClick={() => {
                      playClickSound();
                      onOpenHireMe();
                    }}
                    onMouseEnter={playHoverSound}
                    className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-[#191919] hover:bg-[#EF233C] border border-[#2C2C2C] text-xs font-mono font-bold text-white transition-all cursor-pointer"
                  >
                    <span>Request This Service →</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Animated Service Inquiry Box with Hover & Glow Effects */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-r from-[#111111] via-[#161616] to-[#111111] border border-[#2C2C2C] hover:border-[#EF233C]/60 rounded-3xl p-8 sm:p-12 overflow-hidden shadow-2xl group transition-all duration-500"
        >
          {/* Background Glow Orbs */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#D90429]/15 rounded-full blur-3xl group-hover:bg-[#D90429]/30 transition-all duration-700 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#EF233C]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C]">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>READY TO BUILD YOUR PROJECT?</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
                Have a Custom Service Requirement?
              </h3>
              <p className="text-sm sm:text-base text-[#B8B8B8] font-outfit leading-relaxed">
                Whether you need a full stack web application, a custom Python REST API, or a responsive business website, submit your inquiry for a direct project scope and timeline.
              </p>
            </div>

            {/* Pulsing Animated Inquiry Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="relative shrink-0"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#D90429] to-[#EF233C] rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse" />
              
              <button
                onClick={() => {
                  playClickSound();
                  onOpenHireMe();
                }}
                onMouseEnter={playHoverSound}
                className="relative flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-[#D90429] to-[#EF233C] hover:from-[#EF233C] hover:to-[#D90429] text-white font-mono font-bold text-sm rounded-2xl shadow-2xl transition-all cursor-pointer group/btn overflow-hidden"
              >
                <Send className="w-4 h-4 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                <span>Send Service Inquiry Now →</span>
              </button>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
