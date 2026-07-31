import React from 'react';
import { motion } from 'motion/react';
import { Globe, Layers, Server, Layout, Link as LinkIcon, Rocket, Lock, CreditCard, Cpu, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { playHoverSound, playClickSound } from '../utils/sound';
import { PageKey } from '../types';

interface ServicesProps {
  onNavigatePage?: (page: PageKey) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigatePage }) => {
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

  // On home page show top 4 primary services
  const homeServices = SERVICES.slice(0, 4);

  return (
    <section id="services" className="py-20 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
              <Cpu className="w-3.5 h-3.5" />
              <span>SPECIALIZED SERVICES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
              Core Technical Deliverables
            </h2>
            <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
              End-to-end backend development and full stack web development capabilities.
            </p>
          </div>

          {onNavigatePage && (
            <button
              onClick={() => {
                playClickSound();
                onNavigatePage('services');
              }}
              onMouseEnter={playHoverSound}
              className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white shadow-xl shadow-[#D90429]/20 transition-all cursor-pointer self-start md:self-auto shrink-0"
            >
              <span>Explore All Services →</span>
            </button>
          )}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {homeServices.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Server;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={playHoverSound}
                className="glass-card p-8 rounded-3xl border border-[#2C2C2C] hover:border-[#EF233C] transition-all duration-300 relative group glass-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#191919] border border-[#2C2C2C] group-hover:border-[#EF233C] flex items-center justify-center text-[#EF233C] transition-colors shadow-inner">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {onNavigatePage && (
                      <button
                        onClick={() => {
                          playClickSound();
                          onNavigatePage('services');
                        }}
                        className="p-2.5 rounded-xl bg-[#111111] border border-[#2C2C2C] text-gray-400 group-hover:text-white group-hover:border-[#EF233C] transition-colors cursor-pointer"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold font-heading text-white group-hover:text-[#EF233C] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#B8B8B8] mt-3 leading-relaxed font-outfit">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#2C2C2C]">
                  <span className="text-[11px] font-mono text-gray-400 uppercase tracking-wider block mb-3">
                    KEY DELIVERABLES:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-outfit text-gray-300">
                    {service.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#EF233C] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Sleek Dark Callout */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded bg-[#D90429] text-white text-xs font-mono font-bold uppercase">
                DIRECT SERVICE PROPOSAL
              </span>
              <h3 className="text-2xl font-bold font-heading text-white">
                Need a Custom Web Application or REST API?
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit">
                I deliver clean codebases, thorough documentation, Postman API collections, and smooth database migrations.
              </p>
            </div>

            {onNavigatePage && (
              <button
                onClick={() => {
                  playClickSound();
                  onNavigatePage('services');
                }}
                onMouseEnter={playHoverSound}
                className="px-6 py-3 bg-[#D90429] hover:bg-[#EF233C] text-white font-mono font-bold text-xs uppercase tracking-wider rounded-xl transition-all shrink-0 cursor-pointer shadow-lg shadow-[#D90429]/30"
              >
                Inquire For Custom Scope →
              </button>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
