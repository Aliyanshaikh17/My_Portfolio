import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Printer, X, FileText, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickSound, playHoverSound } from '../utils/sound';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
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

  const handlePrint = () => {
    playClickSound();
    window.print();
  };

  const handleDownloadPDF = () => {
    playClickSound();
    const element = document.createElement('a');
    element.href = '/Aliyan_Shaikh_Resume.pdf';
    element.download = 'Aliyan_Shaikh_Resume.pdf';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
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
          initial={{ scale: 0.95, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.95, y: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-8 max-w-4xl w-full h-[88vh] flex flex-col shadow-2xl relative overflow-hidden"
          data-lenis-prevent
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between pb-4 border-b border-[#2C2C2C] mb-6 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#191919] border border-[#2C2C2C] flex items-center justify-center text-[#EF233C]">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                  Curriculum Vitae / Resume
                </h3>
                <span className="text-xs font-mono text-gray-400">Aliyan Shaikh • Full Stack Python Developer</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={handleDownloadPDF}
                onMouseEnter={playHoverSound}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-xs font-mono font-bold text-white transition-all shadow-lg cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download Document</span>
              </button>

              <button
                onClick={() => {
                  playClickSound();
                  onClose();
                }}
                className="p-2.5 rounded-xl bg-[#191919] text-gray-400 hover:text-white hover:border-[#EF233C] border border-[#2C2C2C] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Resume Canvas (Replicating exact PDF style layout) */}
          <div 
            className="bg-[#FFFFFF] text-[#111111] p-6 sm:p-12 rounded-2xl shadow-xl space-y-6 overflow-y-auto flex-1 h-full font-serif text-sm leading-relaxed"
            data-lenis-prevent
          >
            {/* Header */}
            <div className="text-center space-y-1.5 pb-4 border-b border-gray-300">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#1E40AF] tracking-wide font-sans">
                Aliyan Shaikh |{' '}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563EB] hover:underline font-normal text-lg sm:text-xl inline-flex items-center gap-1"
                >
                  Linkedin Profile
                  <ExternalLink className="w-4 h-4 inline" />
                </a>
              </h1>
              <p className="text-xs sm:text-sm text-gray-800 font-sans">
                Nashik, Maharashtra | +91 7499166277 |{' '}
                <a href="mailto:aliyanshaikh817@gmail.com" className="text-[#2563EB] hover:underline">
                  aliyanshaikh817@gmail.com
                </a>
              </p>
            </div>

            {/* Summary */}
            <div className="space-y-1.5">
              <h2 className="text-sm sm:text-base font-bold font-sans text-[#1E40AF] uppercase tracking-wider border-b border-gray-200 pb-1">
                SUMMARY
              </h2>
              <p className="text-gray-800 text-xs sm:text-sm leading-relaxed font-sans">
                Aspiring Full Stack Python Developer with <strong>9+ months of experience</strong> skilled in{' '}
                <strong>Python, Django, DRF And React.js</strong>. Experienced in{' '}
                <strong>building REST APIs, implementing JWT authentication, and working with PostgreSQL, Git, and GitHub</strong>. Passionate about developing scalable web applications and continuously learning technologies.
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-2">
              <h2 className="text-sm sm:text-base font-bold font-sans text-[#1E40AF] uppercase tracking-wider border-b border-gray-200 pb-1">
                EXPERIENCE
              </h2>
              <div className="space-y-1 font-sans">
                <div className="flex flex-col sm:flex-row justify-between sm:items-baseline text-xs sm:text-sm font-bold text-gray-900">
                  <span>FutureBright IT Solution Pvt.Ltd. Nashik</span>
                  <span className="font-semibold text-gray-700">Sep 2025 - Pursuing</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-800 italic">Python Django developer</p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-gray-800 pt-1">
                  <li>Developed backend applications using Python and Django.</li>
                  <li>Built RESTful APIs using Django REST Framework.</li>
                  <li>Worked with PostgreSQL and MongoDB databases.</li>
                  <li>Tested APIs using Postman and collaborated using Git and GitHub.</li>
                </ul>
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-3 font-sans">
              <h2 className="text-sm sm:text-base font-bold font-sans text-[#1E40AF] uppercase tracking-wider border-b border-gray-200 pb-1">
                PROJECTS
              </h2>
              
              {/* Orbit */}
              <div className="space-y-1">
                <h3 className="font-bold text-xs sm:text-sm text-gray-900">
                  Orbit – Recruitment & Job Management Portal
                </h3>
                <p className="text-xs text-gray-700 font-semibold">
                  Tech Stack: React.js, Python, Django, DRF, PostgreSQL, JWT, Git
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-gray-800 pt-1">
                  <li>
                    Developed a full-stack recruitment portal for managing job postings, candidates, and applications. Built responsive React.js interfaces and integrated them with Django REST APIs.
                  </li>
                  <li>
                    Implemented JWT-based authentication, role-based access control, and candidate management features. Designed database models, performed API testing, debugging, and collaborated using Git in an Agile environment.
                  </li>
                </ul>
              </div>

              {/* RangKarigari */}
              <div className="space-y-1 pt-1">
                <h3 className="font-bold text-xs sm:text-sm text-gray-900">
                  RangKarigari – Service Booking & Business Platform
                </h3>
                <p className="text-xs text-gray-700 font-semibold">
                  Tech Stack: React.js, Python, Django, DRF, PostgreSQL, Redis, Razorpay, JWT
                </p>
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-gray-800 pt-1">
                  <li>
                    Developed a full-stack service booking platform with secure user authentication and online payments. Built responsive React.js interfaces and integrated them with Django REST APIs.
                  </li>
                  <li>
                    Implemented Razorpay payment gateway, JWT authentication, and booking management features. Optimized performance using Redis and PostgreSQL, and participated in testing and debugging.
                  </li>
                </ul>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2 font-sans">
              <h2 className="text-sm sm:text-base font-bold font-sans text-[#1E40AF] uppercase tracking-wider border-b border-gray-200 pb-1">
                TECHNICAL SKILLS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs sm:text-sm text-gray-800 font-sans">
                <div className="flex gap-2">
                  <span className="font-bold min-w-[120px]">● Languages</span>
                  <span>: HTML, CSS, JavaScript, Python</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold min-w-[120px]">● Frameworks</span>
                  <span>: Django, Django REST Framework (DRF), React.JS</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold min-w-[120px]">● Backend</span>
                  <span>: REST API Development</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold min-w-[120px]">● Database</span>
                  <span>: PostgreSQL , Sqlite3</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold min-w-[120px]">● Cloud & DevOps</span>
                  <span>: AWS (Basic), Docker (Basic)</span>
                </div>
                <div className="flex gap-2">
                  <span className="font-bold min-w-[120px]">● Tools</span>
                  <span>: Git, GitHub, VS Code , Postman, Swagger</span>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="space-y-1.5 font-sans pt-1">
              <h2 className="text-sm sm:text-base font-bold font-sans text-[#1E40AF] uppercase tracking-wider border-b border-gray-200 pb-1">
                EDUCATION
              </h2>
              <div className="flex flex-col sm:flex-row justify-between sm:items-baseline text-xs sm:text-sm text-gray-900">
                <span className="font-semibold">B. Sc. (Computer Science)</span>
                <span className="font-medium text-gray-700">K.G.D.M. College Of Niphad | Pursuing</span>
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
