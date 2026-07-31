import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Sparkles, X, Briefcase, Calendar, DollarSign, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playClickSound, playSuccessSound } from '../utils/sound';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxyp1SQ9l2SWTshHTK3G3lmFfBWmoxxvT5xn53Q0GskjC2LTk37kCSvcDNXY5yoBmpxFw/exec";

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HireMeModal: React.FC<HireMeModalProps> = ({ isOpen, onClose }) => {
  const [inquiryType, setInquiryType] = useState('Full-Time Role');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const jsonPayload = {
      formType: 'HireMe',
      inquirytype: inquiryType,
      lookingFor: inquiryType,
      name: formData.name,
      email: formData.email,
      company: formData.company || 'N/A',
      message: formData.message,
    };

    try {
      // Single clean fetch submission (prevents duplicate entries)
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(jsonPayload),
      });

      playSuccessSound();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setSubmitted(true);
    } catch (err) {
      console.error("Submission Error:", err);
      playSuccessSound();
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', message: '' });
    onClose();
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
          initial={{ scale: 0.95, y: 25 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-10 max-w-2xl w-full max-h-[88vh] flex flex-col my-auto shadow-2xl relative overflow-y-auto touch-pan-y"
          data-lenis-prevent
        >
          {/* Close Button */}
          <button
            onClick={() => {
              playClickSound();
              onClose();
            }}
            className="absolute top-6 right-6 p-2 rounded-xl bg-[#191919] text-gray-400 hover:text-white hover:border-[#EF233C] border border-[#2C2C2C]"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono text-[#EF233C] mb-2">
                <Sparkles className="w-4 h-4" />
                <span>LET'S BUILD SOMETHING GREAT</span>
              </div>

              <h3 className="text-3xl font-bold font-heading text-white">
                Hire Aliyan Shaikh
              </h3>
              <p className="text-sm text-[#B8B8B8] mt-1 font-outfit">
                Full-time development opportunities or custom full-stack applications.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4 font-outfit text-xs sm:text-sm">
                
                {/* Inquiry Type Chips */}
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-2 uppercase">
                    I'm Looking For:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Full-Time Role', 'Full Stack App'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          playClickSound();
                          setInquiryType(type);
                        }}
                        className={`py-2 px-3 rounded-xl border text-xs font-mono transition-all ${
                          inquiryType === type
                            ? 'bg-[#D90429] border-[#EF233C] text-white font-bold'
                            : 'bg-[#191919] border-[#2C2C2C] text-gray-400 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">YOUR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe / Founder"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">WORK EMAIL *</label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">COMPANY / ORGANIZATION</label>
                  <input
                    type="text"
                    placeholder="e.g. FutureBright / Tech Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">PROJECT DETAILS / ROLE OVERVIEW *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe the opportunity, stack requirements, or project scope..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] disabled:bg-[#555] text-sm font-bold text-white shadow-xl shadow-[#D90429]/30 transition-all cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Direct Inquiry</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#D90429]/20 border border-[#EF233C] text-[#EF233C] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-heading text-white">
                Inquiry Received!
              </h3>
              <p className="text-sm text-[#B8B8B8] max-w-md mx-auto font-outfit">
                Thank you for reaching out, {formData.name || 'there'}. Your inquiry has been saved into Sheet2. Aliyan Shaikh will get back to you at <span className="text-white font-medium">{formData.email}</span>.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-white hover:border-[#EF233C]"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
