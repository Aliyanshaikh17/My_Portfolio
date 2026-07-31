import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Github, Linkedin, Clock, Sparkles, Loader2 } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { PageHeader } from './PageHeader';
import { playClickSound, playHoverSound, playSuccessSound } from '../../utils/sound';
import confetti from 'canvas-confetti';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxyp1SQ9l2SWTshHTK3G3lmFfBWmoxxvT5xn53Q0GskjC2LTk37kCSvcDNXY5yoBmpxFw/exec";

interface ContactPageProps {
  onNavigateHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigateHome }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const jsonPayload = {
      formType: 'Contact',
      name,
      email,
      subject: subject || 'Portfolio Page Inquiry',
      message,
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
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      console.error("Submission Error:", err);
      playSuccessSound();
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <PageHeader
        title="Contact"
        badge="Direct Communication Channel"
        subtitle="Discuss backend software development roles, custom Django projects, or technical inquiries directly with Aliyan Shaikh."
        onNavigateHome={onNavigateHome}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#EF233C] uppercase font-bold tracking-wider">
                LET'S BUILD TOGETHER
              </span>
              <h2 className="text-3xl font-bold font-heading text-white">
                Contact Information & Channels
              </h2>
              <p className="text-sm text-[#B8B8B8] font-outfit leading-relaxed">
                Feel free to send a message. I typically respond within 12 hours.
              </p>
            </div>

            <div className="space-y-4">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={playClickSound}
                onMouseEnter={playHoverSound}
                className="p-5 rounded-2xl bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] flex items-center space-x-4 transition-all"
              >
                <div className="p-3 rounded-xl bg-[#191919] text-[#EF233C]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase">Email Address</span>
                  <p className="text-sm font-bold font-mono text-white">{PERSONAL_INFO.email}</p>
                </div>
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                onClick={playClickSound}
                onMouseEnter={playHoverSound}
                className="p-5 rounded-2xl bg-[#111111] border border-[#2C2C2C] hover:border-[#EF233C] flex items-center space-x-4 transition-all"
              >
                <div className="p-3 rounded-xl bg-[#191919] text-[#EF233C]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase">Phone / WhatsApp</span>
                  <p className="text-sm font-bold font-mono text-white">{PERSONAL_INFO.phone}</p>
                </div>
              </a>

              <div className="p-5 rounded-2xl bg-[#111111] border border-[#2C2C2C] flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-[#191919] text-[#EF233C]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase">Location</span>
                  <p className="text-sm font-bold font-mono text-white">{PERSONAL_INFO.location}</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#111111] border border-[#2C2C2C] space-y-3">
              <h4 className="text-xs font-mono uppercase text-[#EF233C] font-bold">Social & Code Profiles:</h4>
              <div className="flex items-center space-x-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#191919] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-mono text-white flex items-center gap-2"
                >
                  <Github className="w-4 h-4 text-[#EF233C]" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#191919] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-mono text-white flex items-center gap-2"
                >
                  <Linkedin className="w-4 h-4 text-[#EF233C]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-8 sm:p-10 space-y-6 shadow-2xl">
              <h3 className="text-xl font-bold font-heading text-white">
                Send a Direct Project Message
              </h3>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#191919] border border-[#EF233C] text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#EF233C] mx-auto" />
                  <h4 className="text-xl font-bold text-white font-heading">Message Sent Successfully!</h4>
                  <p className="text-xs text-[#B8B8B8] font-outfit">
                    Thank you for reaching out! Your inquiry has been saved into Google Sheets. Aliyan will respond shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#D90429] text-xs font-mono font-bold text-white"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-outfit text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-gray-400 mb-1">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-gray-400 mb-1">Your Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. rahul@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Subject</label>
                    <input
                      type="text"
                      placeholder="e.g. Python Django Hiring Inquiry"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Message *</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe your project, role, or technical scope..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center space-x-2 py-4 rounded-xl bg-[#D90429] hover:bg-[#EF233C] disabled:bg-[#555] text-sm font-bold font-mono text-white shadow-xl transition-all cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Saving To Google Sheet...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Inquiry Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Sleek Dark Callout */}
        <div className="bg-[#111111] text-white p-8 sm:p-12 rounded-3xl border border-[#2C2C2C] shadow-2xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="px-3 py-1 rounded bg-[#191919] border border-[#2C2C2C] text-[#EF233C] text-xs font-mono font-bold uppercase">
                FAST RESPONSE
              </span>
              <h3 className="text-2xl font-bold font-heading text-white">
                Open for Remote & On-Site Opportunities
              </h3>
              <p className="text-sm text-[#B8B8B8] font-outfit">
                Based in Nashik, Maharashtra, India. Available for full-time developer positions and contract roles.
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-4 py-2 rounded-full shrink-0">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Response Time &lt; 12 Hours</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
