import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Play, RotateCcw, Copy, Check, Sparkles, X } from 'lucide-react';
import { SIMULATED_API_ENDPOINTS } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';

interface TerminalPlaygroundProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalPlayground: React.FC<TerminalPlaygroundProps> = ({ isOpen, onClose }) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState(SIMULATED_API_ENDPOINTS[0]);
  const [copied, setCopied] = useState(false);
  const [customCommand, setCustomCommand] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'Aliyan Shaikh REST API Gateway v1.0 initialized.',
    'Type or select an endpoint below to execute simulated HTTP requests.'
  ]);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleRunEndpoint = (ep = selectedEndpoint) => {
    playClickSound();
    setTerminalLogs((prev) => [
      ...prev,
      `> ${ep.method} ${ep.endpoint}`,
      `HTTP/1.1 200 OK [Latency: ${Math.floor(Math.random() * 18) + 8}ms]`,
      JSON.stringify(ep.response, null, 2)
    ]);
  };

  const handleCopyCurl = () => {
    playClickSound();
    navigator.clipboard.writeText(`curl -X ${selectedEndpoint.method} "https://aliyanshaikh.dev${selectedEndpoint.endpoint}"`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClearLogs = () => {
    playClickSound();
    setTerminalLogs(['Terminal output cleared. Ready for next API execution.']);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1000] bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-hidden"
        onClick={onClose}
        data-lenis-prevent
      >
        <motion.div
          initial={{ scale: 0.95, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] flex flex-col my-auto shadow-2xl relative overflow-y-auto touch-pan-y"
          data-lenis-prevent
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#2C2C2C] mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-[#191919] border border-[#2C2C2C] flex items-center justify-center text-[#EF233C]">
                <Terminal className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading text-white flex items-center gap-2">
                  <span>Interactive REST API Playground</span>
                  <Sparkles className="w-4 h-4 text-[#EF233C]" />
                </h3>
                <span className="text-xs font-mono text-gray-400">Test live backend endpoints for Aliyan Shaikh</span>
              </div>
            </div>

            <button
              onClick={() => {
                playClickSound();
                onClose();
              }}
              className="p-2 rounded-xl bg-[#191919] text-gray-400 hover:text-white hover:border-[#EF233C] border border-[#2C2C2C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Endpoint Selector */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider block mb-1">
                AVAILABLE API ENDPOINTS:
              </span>

              {SIMULATED_API_ENDPOINTS.map((ep) => (
                <button
                  key={ep.endpoint}
                  onClick={() => {
                    playClickSound();
                    setSelectedEndpoint(ep);
                  }}
                  onMouseEnter={playHoverSound}
                  className={`w-full text-left p-3.5 rounded-2xl border text-xs font-mono transition-all ${
                    selectedEndpoint.endpoint === ep.endpoint
                      ? 'bg-[#191919] border-[#EF233C] text-white shadow-lg'
                      : 'bg-[#080808] border-[#2C2C2C] text-[#B8B8B8] hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-[#D90429] text-white font-bold text-[10px]">
                      {ep.method}
                    </span>
                    <span className="text-gray-400 text-[10px]">{ep.endpoint}</span>
                  </div>
                  <p className="mt-2 text-gray-300 font-outfit text-xs truncate">
                    {ep.description}
                  </p>
                </button>
              ))}

              <div className="pt-2 flex space-x-2">
                <button
                  onClick={() => handleRunEndpoint()}
                  onMouseEnter={playHoverSound}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white transition-all"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Execute Endpoint</span>
                </button>

                <button
                  onClick={handleCopyCurl}
                  onMouseEnter={playHoverSound}
                  className="p-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-gray-300 hover:text-white"
                  title="Copy curl command"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Right Terminal Output Log */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#080808] border border-[#2C2C2C] p-4 font-mono text-xs min-h-[320px]">
              <div className="flex items-center justify-between pb-2 border-b border-[#2C2C2C] mb-3 text-gray-400 text-[11px]">
                <span>terminal_output.log</span>
                <button
                  onClick={handleClearLogs}
                  className="flex items-center space-x-1 hover:text-white text-[#EF233C]"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear</span>
                </button>
              </div>

              {/* Console Logs */}
              <div className="flex-1 overflow-y-auto max-h-[260px] space-y-2 text-emerald-400 pr-2">
                {terminalLogs.map((log, i) => (
                  <pre key={i} className="whitespace-pre-wrap font-mono leading-relaxed">
                    <code>{log}</code>
                  </pre>
                ))}
              </div>

              {/* Command Input Prompt */}
              <div className="mt-3 pt-3 border-t border-[#2C2C2C] flex items-center space-x-2 text-gray-400">
                <span className="text-[#EF233C] font-bold">$</span>
                <input
                  type="text"
                  placeholder="Click Execute above to test endpoint..."
                  readOnly
                  className="w-full bg-transparent text-white font-mono text-xs focus:outline-none"
                />
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
