"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from './ui/GlassCard';

export default function CoachChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: string, text: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;
    setIsLoading(true);
    const userMsg = { role: "user", text: message };
    setChatHistory([...chatHistory, userMsg]);
    setMessage("");

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message, vision: "Building a legacy of focus" }),
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: "model", text: data.text }]);
    } catch (e) {
      console.error("Coach is offline");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-12 right-12 z-50">
        <button 
          onClick={() => setIsOpen(true)}
          className="h-24 w-24 rounded-full bg-white text-black shadow-[0_0_50px_rgba(255,255,255,0.3)] flex items-center justify-center hover:scale-110 transition-all duration-700 group"
        >
          <div className="text-[11px] font-black tracking-widest group-hover:tracking-[0.4em] transition-all uppercase">Coach</div>
        </button>
      </div>

      {/* The Chat Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center p-4 md:p-12 bg-black/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="w-full max-w-2xl h-[80vh] flex flex-col"
            >
              <GlassCard className="flex-1 flex flex-col overflow-hidden !rounded-t-[3rem] !rounded-b-none border-b-0">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-accent-sky text-[10px] uppercase tracking-[0.4em] font-bold">The Beacon</span>
                  <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white">CLOSE</button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
                  {chatHistory.length === 0 && (
                    <p className="text-2xl font-light italic text-white/30 pt-10">What is weighing on your mind, on your path to becoming?</p>
                  )}
                  {chatHistory.map((chat, i) => (
                    <div key={i} className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-4 rounded-2xl ${chat.role === 'user' ? 'bg-white/10 italic' : 'text-accent-sky font-light text-lg'}`}>
                        {chat.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && <div className="text-white/20 animate-pulse text-xs tracking-widest">THE FUTURE SELF IS REFLECTING...</div>}
                </div>

                <div className="mt-6 relative">
                  <input 
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Type a thought..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-white/30 transition-all"
                  />
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}