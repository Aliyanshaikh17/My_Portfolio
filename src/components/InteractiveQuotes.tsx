import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Heart, Shuffle, Copy, Check, Sparkles, Plus, Send, X, Code, Terminal, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { DEVELOPER_QUOTES } from '../data/portfolioData';
import { DeveloperQuote } from '../types';
import { playClickSound, playHoverSound, playSuccessSound } from '../utils/sound';

export const InteractiveQuotes: React.FC = () => {
  const [quotesList, setQuotesList] = useState<DeveloperQuote[]>(DEVELOPER_QUOTES);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeQuoteIndex, setActiveQuoteIndex] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [likedQuotes, setLikedQuotes] = useState<Record<string, boolean>>({});
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);

  React.useEffect(() => {
    if (isSubmitModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSubmitModalOpen]);
  
  // Custom submission state
  const [newQuoteText, setNewQuoteText] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newCategory, setNewCategory] = useState<'Clean Code' | 'Architecture' | 'Passion' | 'Debugging'>('Clean Code');

  const categories = ['All', 'Clean Code', 'Architecture', 'Passion', 'Debugging'];

  const filteredQuotes = activeCategory === 'All'
    ? quotesList
    : quotesList.filter(q => q.category === activeCategory);

  const currentQuote = filteredQuotes[activeQuoteIndex % filteredQuotes.length] || quotesList[0];

  const handleNextQuote = () => {
    playClickSound();
    setActiveQuoteIndex((prev) => (prev + 1) % filteredQuotes.length);
  };

  const handleCopyQuote = () => {
    playClickSound();
    navigator.clipboard.writeText(`"${currentQuote.quote}" — ${currentQuote.author} (${currentQuote.role})`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLikeQuote = (id: string) => {
    playSuccessSound();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 }
    });

    setLikedQuotes((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));

    setQuotesList((prev) =>
      prev.map((q) => {
        if (q.id === id) {
          const isLiked = likedQuotes[id];
          return {
            ...q,
            favoriteCount: isLiked ? q.favoriteCount - 1 : q.favoriteCount + 1
          };
        }
        return q;
      })
    );
  };

  const handleAddCustomQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuoteText.trim() || !newAuthor.trim()) return;

    playSuccessSound();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    const createdQuote: DeveloperQuote = {
      id: `user-q-${Date.now()}`,
      quote: newQuoteText,
      author: newAuthor,
      role: newRole || 'Developer Community',
      category: newCategory,
      favoriteCount: 1
    };

    setQuotesList([createdQuote, ...quotesList]);
    setIsSubmitModalOpen(false);
    setNewQuoteText('');
    setNewAuthor('');
    setNewRole('');
    setActiveCategory('All');
    setActiveQuoteIndex(0);
  };

  return (
    <section className="py-20 relative bg-[#0D0D0D] border-t border-[#2C2C2C]/60 overflow-hidden">
      {/* Soft Background Accent */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-[#D90429]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#191919] border border-[#2C2C2C] text-xs font-mono text-[#EF233C] mb-4">
            <Quote className="w-3.5 h-3.5" />
            <span>INTERACTIVE DEVELOPER WISDOM & QUOTES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-white tracking-tight">
            Quotes That Drive Developer Mindset
          </h2>
          <p className="text-[#B8B8B8] text-base sm:text-lg mt-3 font-outfit">
            Explore curated software quotes, architectural philosophies, and submit your own developer wisdom.
          </p>
        </div>

        {/* Category Filters & Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playClickSound();
                  setActiveCategory(cat);
                  setActiveQuoteIndex(0);
                }}
                onMouseEnter={playHoverSound}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-[#D90429] text-white shadow-lg shadow-[#D90429]/20 font-bold'
                    : 'bg-[#191919] text-[#B8B8B8] border border-[#2C2C2C] hover:text-white hover:border-[#EF233C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              playClickSound();
              setIsSubmitModalOpen(true);
            }}
            onMouseEnter={playHoverSound}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-[#191919] hover:bg-[#222222] border border-[#2C2C2C] hover:border-[#EF233C] text-xs font-mono text-white transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#EF233C]" />
            <span>Add Your Favorite Quote</span>
          </button>
        </div>

        {/* Main High-Contrast Light Surface Feature Quote Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuote.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-[#FFFFFF] text-[#111111] p-8 sm:p-12 rounded-3xl border-2 border-[#E5E7EB] shadow-2xl relative overflow-hidden"
          >
            {/* Top Badge & Quote Category */}
            <div className="flex items-center justify-between pb-6 border-b border-[#E5E7EB] mb-6">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-[#111111] text-white text-xs font-mono font-bold uppercase tracking-wider">
                  {currentQuote.category}
                </span>
                <span className="text-xs font-mono text-gray-500">
                  Quote #{currentQuote.id}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopyQuote}
                  onMouseEnter={playHoverSound}
                  className="p-2.5 rounded-xl bg-[#F3F4F6] hover:bg-[#E5E7EB] text-gray-700 hover:text-black border border-gray-300 transition-colors flex items-center space-x-1 text-xs font-mono"
                  title="Copy quote"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span className="hidden sm:inline">{copied ? 'Copied!' : 'Copy'}</span>
                </button>

                <button
                  onClick={handleNextQuote}
                  onMouseEnter={playHoverSound}
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-white font-mono text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Shuffle Quote</span>
                </button>
              </div>
            </div>

            {/* Quote Body */}
            <div className="relative py-4">
              <Quote className="w-12 h-12 text-[#D90429]/20 absolute -top-4 -left-2 pointer-events-none" />
              <p className="text-xl sm:text-3xl font-bold font-heading text-[#080808] leading-tight relative z-10 pl-6 sm:pl-8">
                "{currentQuote.quote}"
              </p>
            </div>

            {/* Author & Upvote Counter Footer */}
            <div className="mt-8 pt-6 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-bold font-heading text-[#080808]">
                  {currentQuote.author}
                </h4>
                <p className="text-xs font-mono text-gray-600">
                  {currentQuote.role}
                </p>
              </div>

              <button
                onClick={() => handleLikeQuote(currentQuote.id)}
                onMouseEnter={playHoverSound}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-full border text-xs font-mono font-bold transition-all ${
                  likedQuotes[currentQuote.id]
                    ? 'bg-[#D90429] text-white border-[#D90429] shadow-md'
                    : 'bg-[#F3F4F6] text-gray-800 border-gray-300 hover:border-[#D90429]'
                }`}
              >
                <Heart className={`w-4 h-4 ${likedQuotes[currentQuote.id] ? 'fill-white' : 'text-[#D90429]'}`} />
                <span>{currentQuote.favoriteCount} Upvotes</span>
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Small Quote Cards Grid below */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {quotesList.slice(0, 3).map((q) => (
            <div
              key={q.id}
              onClick={() => {
                playClickSound();
                setActiveQuoteIndex(quotesList.findIndex(item => item.id === q.id));
              }}
              onMouseEnter={playHoverSound}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                currentQuote.id === q.id
                  ? 'bg-[#FFFFFF] text-black border-[#D90429] shadow-lg'
                  : 'bg-[#141414] text-[#B8B8B8] border-[#2C2C2C] hover:border-gray-500'
              }`}
            >
              <div className="flex justify-between items-center text-[10px] font-mono mb-3">
                <span className={`px-2 py-0.5 rounded ${currentQuote.id === q.id ? 'bg-[#D90429] text-white font-bold' : 'bg-[#191919] text-gray-400'}`}>
                  {q.category}
                </span>
                <span className="flex items-center gap-1 text-gray-400">
                  <Heart className="w-3 h-3 text-[#EF233C]" />
                  {q.favoriteCount}
                </span>
              </div>
              <p className={`text-xs font-outfit line-clamp-2 italic ${currentQuote.id === q.id ? 'text-black font-semibold' : 'text-gray-300'}`}>
                "{q.quote}"
              </p>
              <p className={`mt-3 text-[11px] font-bold font-heading ${currentQuote.id === q.id ? 'text-[#D90429]' : 'text-white'}`}>
                — {q.author}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* Modal for Submitting a Custom Quote */}
      <AnimatePresence>
        {isSubmitModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-hidden"
            onClick={() => setIsSubmitModalOpen(false)}
            data-lenis-prevent
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#111111] border border-[#2C2C2C] rounded-3xl p-6 sm:p-8 max-w-lg w-full max-h-[88vh] flex flex-col my-auto shadow-2xl relative overflow-y-auto touch-pan-y"
              data-lenis-prevent
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#2C2C2C] mb-6">
                <div className="flex items-center space-x-2 text-white font-bold font-heading text-lg">
                  <MessageSquare className="w-5 h-5 text-[#EF233C]" />
                  <span>Submit Developer Wisdom</span>
                </div>
                <button
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="p-2 rounded-xl bg-[#191919] text-gray-400 hover:text-white border border-[#2C2C2C]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddCustomQuote} className="space-y-4 font-outfit text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">
                    Developer Quote / Wisdom Statement *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="e.g. Good code is its own best documentation..."
                    value={newQuoteText}
                    onChange={(e) => setNewQuoteText(e.target.value)}
                    className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">
                      Author Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ada Lovelace"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">
                      Role / Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Lead Developer"
                      value={newRole}
                      onChange={(e) => setNewRole(e.target.value)}
                      className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1 uppercase">
                    Category Tag
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full bg-[#080808] border border-[#2C2C2C] focus:border-[#EF233C] rounded-xl p-3 text-white focus:outline-none"
                  >
                    <option value="Clean Code">Clean Code</option>
                    <option value="Architecture">Architecture</option>
                    <option value="Passion">Passion</option>
                    <option value="Debugging">Debugging</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl bg-[#D90429] hover:bg-[#EF233C] text-sm font-bold text-white shadow-xl transition-all cursor-pointer mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Add Quote to Interactive List</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
