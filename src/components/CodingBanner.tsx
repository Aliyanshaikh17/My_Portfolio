import React from 'react';
import { motion } from 'motion/react';
import { Code, Terminal, Cpu, Database, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { playClickSound, playHoverSound } from '../utils/sound';

interface CodingBannerProps {
  onOpenTerminal: () => void;
  onOpenHireMe: () => void;
}

export const CodingBanner: React.FC<CodingBannerProps> = ({ onOpenTerminal, onOpenHireMe }) => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden my-12">
      {/* Background Coding Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop"
          alt="Coding Workspace Background"
          className="w-full h-full object-cover object-center filter contrast-125 brightness-[0.35]"
        />
        {/* Dark & Crimson Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/85 to-[#080808]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]" />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#D90429]/20 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text Overlay */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111111]/90 border border-[#2C2C2C] backdrop-blur-md text-xs font-mono text-[#EF233C]">
              <Code className="w-3.5 h-3.5" />
              <span>BEHIND THE CODE • DEVELOPMENT WITH INTENTION</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading text-white uppercase tracking-tight leading-[1.1]">
              Writing Code Is Art.<br />
              <span className="text-[#D90429]">Architecting Systems</span> Is Software Craft.
            </h2>

            <p className="text-[#D1D5DB] text-base sm:text-xl font-outfit max-w-2xl font-light leading-relaxed">
              Every Django REST serializer, PostgreSQL index, and React state Hook is crafted with a single mission: delivering sub-second API performance with 99.9% reliability.
            </p>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-[#111111]/80 border border-[#2C2C2C] backdrop-blur-md">
                <div className="flex items-center space-x-2 text-[#EF233C] mb-1">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase">Latency</span>
                </div>
                <p className="text-2xl font-extrabold font-heading text-white">35% Faster</p>
                <p className="text-[11px] text-[#A1A1AA] font-outfit">API response optimization</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#111111]/80 border border-[#2C2C2C] backdrop-blur-md">
                <div className="flex items-center space-x-2 text-[#EF233C] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase">Security</span>
                </div>
                <p className="text-2xl font-extrabold font-heading text-white">Stateless JWT</p>
                <p className="text-[11px] text-[#A1A1AA] font-outfit">Token rotation & RBAC</p>
              </div>

              <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-[#111111]/80 border border-[#2C2C2C] backdrop-blur-md">
                <div className="flex items-center space-x-2 text-[#EF233C] mb-1">
                  <Database className="w-4 h-4" />
                  <span className="text-xs font-mono font-bold uppercase">Queries</span>
                </div>
                <p className="text-2xl font-extrabold font-heading text-white">Zero N+1</p>
                <p className="text-[11px] text-[#A1A1AA] font-outfit">Relational query tuning</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  playClickSound();
                  onOpenTerminal();
                }}
                onMouseEnter={playHoverSound}
                className="flex items-center space-x-2.5 px-6 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-bold font-mono text-white shadow-xl shadow-[#D90429]/30 transition-all cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
                <span>Launch Interactive Terminal</span>
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  onOpenHireMe();
                }}
                onMouseEnter={playHoverSound}
                className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#191919]/90 border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-bold font-mono text-white transition-all cursor-pointer"
              >
                <span>Hire Aliyan Shaikh</span>
                <ArrowRight className="w-4 h-4 text-[#EF233C]" />
              </button>
            </div>

          </div>

          {/* Right Column: High Contrast Light Glass Code Frame */}
          <div className="lg:col-span-4">
            <div className="bg-[#FFFFFF] text-[#080808] p-6 rounded-3xl border-2 border-[#E5E7EB] shadow-2xl relative">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200 mb-4">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[11px] font-mono text-gray-500 font-semibold">architecture.py</span>
              </div>

              <pre className="font-mono text-xs text-gray-800 leading-relaxed overflow-x-auto p-2 bg-[#F8F9FA] rounded-xl border border-gray-200">
                <code>
{`class BackendArchitect:
    def __init__(self):
        self.stack = ["Django", "DRF", "Postgres"]
        self.standard = "Clean & Scalable"
        
    def execute(self, problem):
        schema = self.normalize(problem)
        apis = self.build_jwt_routes(schema)
        return apis.optimize()`}
                </code>
              </pre>

              <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-100 px-2.5 py-1 rounded-full">
                  Status: 200 OK
                </span>
                <span className="text-[10px] font-mono text-gray-500">
                  Memory: 24MB
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
