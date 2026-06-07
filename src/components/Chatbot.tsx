import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, RotateCcw, HelpCircle, PhoneCall } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Message {
  role: 'user' | 'bot';
  text: string;
}

export default function Chatbot() {
  const { navigateTo } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<Message[]>(() => {
    try {
      const saved = sessionStorage.getItem('chamak_chat_history');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load chat history:', e);
    }
    return [
      {
        role: 'bot',
        text: 'Aura of splendor be upon you! I am your Chamak Alchemical Guide. How may I assist you with your hair restoration, crown treatment, or elixir checkout today?'
      }
    ];
  });
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll on new messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, isTyping, isOpen]);

  // Persist history to session storage
  useEffect(() => {
    try {
      sessionStorage.setItem('chamak_chat_history', JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  // Handle send message
  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', text: textToSend };
    setHistory((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      // Map history to the format expected by our server
      const chatHistory = history.map((h) => ({
        role: h.role,
        text: h.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
        }),
      });

      const contentType = response.headers.get('content-type');
      const isJson = contentType && contentType.includes('application/json');
      const data = isJson ? await response.json() : null;

      if (!response.ok) {
        const errorMsg = data?.error || 'Alchemical link interrupted';
        if (errorMsg.includes('GEMINI_API_KEY') || response.status === 500) {
          setHistory((prev) => [
            ...prev,
            {
              role: 'bot',
              text: "✨ To activate my luxury chatbot wisdom, please verify that your 'GEMINI_API_KEY' is configured in the AI Studio Settings (Secrets) menu. Once configured, I will instantly be ready to speak with you!"
            }
          ]);
          return;
        }
        throw new Error(errorMsg);
      }

      setHistory((prev) => [...prev, { role: 'bot', text: data.text }]);
    } catch (error) {
      console.error('Chat error:', error);
      setHistory((prev) => [
        ...prev,
        {
          role: 'bot',
          text: "Our celestial alchemical link is momentarily resting. Please verify your connection, or review our premium line directly using the Product menu."
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend(input);
    }
  };

  const clearChat = () => {
    setHistory([
      {
        role: 'bot',
        text: 'Chamak ledger refreshed. I stand ready to assist your premium botanical hair concerns. What can I help you find?'
      }
    ]);
  };

  // Luxury suggested quick questions
  const quickPrompts = [
    { label: '✨ Argan Elixir info', text: 'Tell me about the Marrakesh Argan Elixir benefits and price.' },
    { label: '🌿 Crown thickening', text: 'How do I use the Castor Follicle Fortifier for fragile crown and hair growth?' },
    { label: '🥥 Coconut Nectar price', text: 'What is the price of the Coconut Nectar in PKR?' },
    { label: '💫 How to buy?', text: 'Where can I proceed to checkout or fill my cart?' },
    { label: '📱 WhatsApp Contact', text: 'How can I contact customer service on WhatsApp?' }
  ];

  return (
    <div id="chamak-chatbot-wrapper" className="fixed bottom-6 left-6 z-50 font-sans">
      {/* WhatsApp Floating Button - Opposite to AI Chatbot */}
      <a
        href="https://wa.me/971505327854?text=✨%20Hello%20Chamak%20Team!%20I%20would%20like%20to%20inquire%20about%20your%20botanical%20elixirs."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-13 h-13 rounded-full bg-emerald-600 hover:bg-emerald-500 border border-emerald-500/30 text-stone-950 transition-all shadow-[0_0_25px_rgba(16,185,129,0.3)] flex items-center justify-center cursor-pointer group focus:outline-none"
        title="WhatsApp Contact"
      >
        <PhoneCall className="w-5.5 h-5.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chamak-chat-window"
            initial={{ opacity: 0, scale: 0.85, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="w-80 md:w-96 h-[480px] bg-stone-950 border border-amber-500/25 rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden mb-4 border-amber-500/20"
          >
            {/* Header section with brand colors */}
            <div className="p-4 bg-gradient-to-r from-stone-900 to-amber-950/40 border-b border-amber-950/20 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full border border-amber-500/30 bg-stone-950 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xs font-serif tracking-widest text-stone-100 uppercase font-bold">CHAMAK ASSISTANT</h3>
                  <p className="text-[9px] text-amber-500 font-mono tracking-wider">Dubai Walay Celestial Expert</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={clearChat}
                  type="button"
                  title="Clear conversation"
                  className="p-1 rounded-md text-stone-500 hover:text-stone-300 hover:bg-stone-90/50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  type="button"
                  title="Close Assistant"
                  className="p-1 rounded-md text-stone-500 hover:text-stone-300 hover:bg-stone-90/50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent">
              {history.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed tracking-wide ${
                      msg.role === 'user'
                        ? 'bg-amber-950/35 border border-amber-500/20 text-stone-100 rounded-br-none'
                        : 'bg-stone-900/90 border border-stone-800/60 text-stone-300 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-stone-900/90 border border-stone-800/60 rounded-2xl rounded-bl-none p-3 max-w-[85%] flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Panel */}
            <div className="px-4 py-2 border-t border-amber-950/10 bg-stone-950 flex flex-wrap gap-1.5">
              {quickPrompts.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSend(p.text)}
                  className="text-[9.5px] bg-stone-900 hover:bg-amber-950/20 border border-stone-800 hover:border-amber-500/20 text-stone-400 hover:text-amber-400 px-2 py-1 rounded-full transition-all duration-200 text-left line-clamp-1 cursor-pointer font-mono"
                >
                  {p.label}
                </button>
              ))}
            </div>

            {/* Input area */}
            <div className="p-3 bg-stone-900/50 border-t border-amber-950/10 flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask Chamak Assistant..."
                disabled={isTyping}
                className="flex-1 bg-stone-950 border border-stone-800 focus:border-amber-500/60 rounded-xl px-3.5 py-2.5 text-xs text-stone-200 placeholder-stone-600 focus:outline-none transition-colors duration-200 font-mono disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isTyping}
                className="p-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 text-stone-950 disabled:text-stone-600 transition-all duration-200 cursor-pointer flex items-center justify-center shadow-lg active:scale-95 disabled:pointer-events-none"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating active toggle button */}
      <motion.button
        id="chamak-chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-13 h-13 rounded-full bg-stone-900/95 hover:bg-amber-500 border border-amber-500/25 text-amber-400 hover:text-stone-950 transition-all shadow-[0_0_25px_rgba(245,158,11,0.2)] flex items-center justify-center cursor-pointer group focus:outline-none"
        title="Open Chamak Assistant"
      >
        {isOpen ? (
          <X className="w-5 h-5 text-amber-500 group-hover:text-stone-950 transition-colors" />
        ) : (
          <div className="relative">
            <MessageSquare className="w-5.5 h-5.5 group-hover:-translate-y-0.5 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
          </div>
        )}
      </motion.button>
    </div>
  );
}
