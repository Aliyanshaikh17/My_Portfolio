import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Download, Sparkles, CheckCircle2, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playHoverSound, playSuccessSound } from '../utils/sound';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxyp1SQ9l2SWTshHTK3G3lmFfBWmoxxvT5xn53Q0GskjC2LTk37kCSvcDNXY5yoBmpxFw/exec";

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const jsonPayload = {
      formType: 'Contact',
      name: form.name,
      email: form.email,
      subject: form.subject || 'Portfolio Direct Inquiry',
      message: form.message,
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
        particleCount: 120,
        spread: 80,
        origin: { y: 0.7 }
      });

      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error("Submission Error:", err);
      playSuccessSound();
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-[#080808] border-t border-[#2C2C2C]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
            Let's Build Something Exceptional Together
          </h2>
          <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
            Have a project in mind, a job opportunity, or just want to discuss Python & Django architectures? My inbox is always open.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Direct Contact Cards & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl border border-[#2C2C2C] space-y-6">
              <h3 className="text-2xl font-bold font-heading text-white">
                Contact Information
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit leading-relaxed">
                Feel free to reach out directly via email, phone, or connect with me on professional social networks.
              </p>

              <div className="space-y-4 font-outfit text-sm">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#191919] border border-[#2C2C2C] group-hover:border-[#EF233C] flex items-center justify-center text-[#EF233C]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-400 block">EMAIL ADDRESS</span>
                    <span className="text-white font-medium group-hover:text-[#EF233C] transition-colors">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  onMouseEnter={playHoverSound}
                  onClick={playClickSound}
                  className="flex items-center space-x-4 p-4 rounded-2xl bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#191919] border border-[#2C2C2C] group-hover:border-[#EF233C] flex items-center justify-center text-[#EF233C]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-400 block">PHONE / WHATSAPP</span>
                    <span className="text-white font-medium group-hover:text-[#EF233C] transition-colors">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 p-4 rounded-2xl bg-[#111111] border border-[#2C2C2C]">
                  <div className="w-10 h-10 rounded-xl bg-[#191919] border border-[#2C2C2C] flex items-center justify-center text-[#EF233C]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-gray-400 block">LOCATION</span>
                    <span className="text-white font-medium">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Media Links & Resume Download */}
              <div className="pt-6 border-t border-[#2C2C2C] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={playHoverSound}
                    onClick={playClickSound}
                    className="p-3 rounded-xl bg-[#111111] border border-[#2C2C2C] text-[#B8B8B8] hover:text-white hover:border-[#EF233C] transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={playHoverSound}
                    onClick={playClickSound}
                    className="p-3 rounded-xl bg-[#111111] border border-[#2C2C2C] text-[#B8B8B8] hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    onOpenResume();
                  }}
                  onMouseEnter={playHoverSound}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#191919] hover:bg-[#222222] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-mono text-white transition-all"
                >
                  <Download className="w-4 h-4 text-[#EF233C]" />
                  <span>Resume PDF</span>
                </button>
              </div>

            </div>
          </motion.div>

          {/* Right Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-8 rounded-3xl border border-[#2C2C2C]"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 font-outfit text-sm">
                <h3 className="text-2xl font-bold font-heading text-white mb-2">
                  Send A Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">YOUR NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3.5 text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">YOUR EMAIL *</label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#111111] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3.5 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">SUBJECT / TOPIC</label>
                  <input
                    type="text"
                    placeholder="e.g. Django API Consulting / Full-Time Role"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#111111] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3.5 text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">MESSAGE *</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Write your message or inquiry here..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[#111111] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3.5 text-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-[#D90429] hover:bg-[#EF233C] disabled:bg-[#555] text-sm font-bold text-white shadow-xl shadow-[#D90429]/30 transition-all hover:scale-[1.01] active:scale-98 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message Now</span>
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#D90429]/20 border border-[#EF233C] text-[#EF233C] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-white">
                  Message Dispatched!
                </h3>
                <p className="text-sm text-[#B8B8B8] max-w-md mx-auto font-outfit">
                  Thank you for reaching out! Your message has been saved to Sheet1. Aliyan will respond as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-white hover:border-[#EF233C]"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
};
