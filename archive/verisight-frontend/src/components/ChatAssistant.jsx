import React, { useState } from 'react';
import { Send, Bot, User, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatAssistant = ({ contextData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', content: "Hello! I'm your RealityLens AI Assistant. How can I explain the analysis results?" }
  ]);
  const [input, setInput] = useState('');

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    
    // Simulate AI response based on context
    setTimeout(() => {
      let reply = "Based on our analysis, the anomaly points to synthetic generation.";
      if (input.toLowerCase().includes('why')) {
        reply = `I flagged this because ${contextData?.explanations?.[0] || 'of inconsistent patterns in the media'}.`;
      }
      if (input.toLowerCase().includes('pulse') || input.toLowerCase().includes('rppg')) {
        reply = "rPPG (remote photoplethysmography) detects micro-color changes in face pixels corresponding to heartbeat. Fake videos lack this biological signal.";
      }
      setMessages(prev => [...prev, { role: 'bot', content: reply }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 sm:w-96 h-[500px] mb-4 glass-card rounded-2xl flex flex-col overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)] border border-brand-500/30"
          >
            {/* Header */}
            <div className="p-4 bg-dark-900 border-b border-white/5 flex gap-3 items-center">
              <Bot className="w-6 h-6 text-brand-500" />
              <h3 className="font-bold text-white tracking-wide">RealityLens AI Guide</h3>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 custom-scrollbar bg-dark-800/80">
              {messages.map((msg, i) => (
                <div key={i} className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-brand-500/20 text-brand-500' : 'bg-dark-900 text-gray-400 border border-white/10'}`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-brand-500 text-dark-900 rounded-tr-sm font-medium' : 'bg-dark-900 text-gray-300 border border-white/5 rounded-tl-sm'}`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="p-4 bg-dark-900 border-t border-white/5 flex gap-2">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about the analysis..."
                className="flex-1 bg-dark-800 rounded-xl px-4 py-2 outline-none text-white focus:ring-1 focus:ring-brand-500 focus:border-transparent text-sm"
              />
              <button type="submit" className="p-2 bg-brand-500 text-dark-900 rounded-xl hover:bg-brand-600 transition-colors">
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleChat}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-dark-900 border-2 border-brand-500 rounded-full flex items-center justify-center text-brand-500 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:bg-brand-500 hover:text-dark-900 transition-colors"
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>
    </div>
  );
};

export default ChatAssistant;
