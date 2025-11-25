import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Minimize2 } from 'lucide-react';
import { chatWithClinicox } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ClinicoxChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Namaste! I am Clinicox. How can I help you with your health or medical research today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    // Format history for Gemini
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const response = await chatWithClinicox(userMsg, history);
    
    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsTyping(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-fusion-main hover:bg-white text-white hover:text-fusion-main rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all z-50 group"
      >
        <MessageSquare className="w-8 h-8 group-hover:scale-110 transition-transform" />
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 bg-white dark:bg-dark-card border border-fusion-main/50 rounded-xl shadow-2xl z-50 flex flex-col transition-all duration-300 overflow-hidden ${isMinimized ? 'w-72 h-14' : 'w-96 h-[500px]'}`}>
      {/* Header */}
      <div className="bg-fusion-main/10 p-3 border-b border-fusion-main/30 flex justify-between items-center cursor-pointer" onClick={() => !isMinimized && setIsMinimized(true)}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-fusion-accent rounded-full animate-pulse"></div>
          <span className="font-bold text-fusion-main font-mono">CLINICOX AI</span>
        </div>
        <div className="flex gap-2">
           {isMinimized ? (
             <button onClick={(e) => { e.stopPropagation(); setIsMinimized(false); }} className="hover:text-fusion-main text-gray-400"><Minimize2 size={16} className="rotate-180" /></button>
           ) : (
             <button onClick={(e) => { e.stopPropagation(); setIsMinimized(true); }} className="hover:text-fusion-main text-gray-400"><Minimize2 size={16} /></button>
           )}
           <button onClick={(e) => { e.stopPropagation(); setIsOpen(false); }} className="hover:text-red-500 text-gray-400"><X size={16} /></button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-black/40">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-fusion-main text-white font-medium rounded-br-none' 
                    : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-gray-800 p-3 rounded-lg rounded-bl-none border border-gray-200 dark:border-gray-700 flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white dark:bg-dark-surface border-t border-gray-200 dark:border-gray-800 flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a health question..."
              className="flex-1 bg-gray-100 dark:bg-black border border-gray-300 dark:border-gray-700 rounded p-2 text-sm text-gray-900 dark:text-white focus:border-fusion-main outline-none"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="p-2 bg-fusion-main/10 text-fusion-main border border-fusion-main rounded hover:bg-fusion-main hover:text-white transition disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ClinicoxChat;