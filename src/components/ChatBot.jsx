import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Check, Minimize2 } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Greetings. I am the Apex AI Assistant. How can I guide your team or studies today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const chatbotOptions = [
    { label: 'IT Services Pricing', type: 'services' },
    { label: 'Academy Courses & Fees', type: 'courses' },
    { label: 'Job Placement Partners', type: 'placements' },
    { label: 'Visit Mohali Lab Location', type: 'location' }
  ];

  const getBotResponse = (queryType, textContent = '') => {
    let lower = textContent.toLowerCase();
    
    // Core keyword routes
    if (queryType === 'services' || lower.includes('service') || lower.includes('price') || lower.includes('cost') || lower.includes('develop')) {
      return 'We build customized LLM networks, MERN full-stack platforms, microservices (Go/Rust), and React Native mobile apps. Project estimates range from $3,000 to $20,000. Try our Cost Estimator in the Navbar!';
    }
    if (queryType === 'courses' || lower.includes('course') || lower.includes('training') || lower.includes('learn') || lower.includes('class')) {
      return 'We offer elite specializations in Generative AI, Machine Learning, Full-Stack React, Python, Java, and Systems C++. Each course includes live deployment work. Take our Course Finder Quiz on this page to find your fit!';
    }
    if (queryType === 'placements' || lower.includes('placement') || lower.includes('job') || lower.includes('hire') || lower.includes('salary')) {
      return 'Our placement cell provides portfolio reviews, mock whiteboard technical tests, and direct access to top companies in Mohali (Infosys, TCS, Cognizant, Wipro, and global startups). 95% of graduates secure roles.';
    }
    if (queryType === 'location' || lower.includes('address') || lower.includes('location') || lower.includes('mohali') || lower.includes('reach')) {
      return 'We are located at Phase 8B, Industrial Area, Sector 74, Mohali, Punjab, India. You are welcome to schedule an office walkthrough or demo!';
    }
    
    // Default fallback
    return "I have logged your request. For precise timelines, please click 'Book Free Demo' or fill in our Contact form, and our lead architect will coordinate with you directly!";
  };

  const handleSendMessage = (text, type = 'user') => {
    if (!text.trim()) return;

    // User message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setIsTyping(true);

    // Bot Typing Delay
    setTimeout(() => {
      setIsTyping(false);
      const botReplyText = getBotResponse(type, text);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: botReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Chat window panel */}
      {isOpen && (
        <div className="glass-panel w-[320px] sm:w-[360px] h-[450px] rounded-3xl border border-stone-200 shadow-2xl overflow-hidden mb-4 flex flex-col justify-between animate-scale-up">
          
          {/* Header */}
          <div className="p-4 border-b border-stone-200/50 flex items-center justify-between bg-stone-500/[0.02]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-secondary/20 flex items-center justify-center text-brand-secondary border border-brand-secondary/15">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-100 font-heading">Apex AI Assistant</h4>
                <span className="text-[9px] text-emerald-500 font-semibold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> ONLINE
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary transition-colors cursor-pointer"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Log */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-6 h-6 rounded bg-brand-secondary/10 flex items-center justify-center text-brand-secondary border border-brand-secondary/10 shrink-0 self-end">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-brand-primary text-white rounded-br-none shadow-[0_4px_10px_rgba(108,99,255,0.15)]'
                      : 'bg-stone-500/5 border border-stone-200/20 text-gray-700 rounded-bl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="text-[8px] text-gray-500 block mt-1 text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Loader */}
            {isTyping && (
              <div className="flex gap-2 max-w-[85%]">
                <div className="w-6 h-6 rounded bg-brand-secondary/10 flex items-center justify-center text-brand-secondary border border-brand-secondary/10 shrink-0 self-end">
                  <Bot className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20 text-gray-500 rounded-bl-none text-xs flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          {/* Prompt options */}
          {messages.length === 1 && (
            <div className="p-3 border-t border-stone-200/50 flex flex-wrap gap-1.5">
              {chatbotOptions.map((opt) => (
                <button
                  key={opt.type}
                  onClick={() => handleSendMessage(opt.label, opt.type)}
                  className="px-2.5 py-1.5 rounded-xl bg-stone-500/5 hover:bg-stone-500/10 border border-stone-200/20 text-[9px] font-semibold text-gray-700 hover:text-brand-primary transition-colors cursor-pointer"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {/* Message Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputVal, 'user');
            }}
            className="p-3 border-t border-stone-200/50 flex gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask about courses, prices..."
              className="flex-1 px-3 py-2.5 rounded-xl bg-stone-500/5 border border-stone-200/50 text-xs text-gray-100 placeholder-gray-400 focus:outline-none focus:border-brand-secondary transition-colors"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-brand-primary text-white hover:bg-brand-secondary hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-primary to-brand-secondary hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] flex items-center justify-center text-white transition-all transform hover:scale-105 relative cursor-pointer"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5 animate-pulse" />}
        {/* Glowing badge */}
        {!isOpen && (
          <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-brand-secondary border-2 border-[#FAF8F5] flex items-center justify-center" />
        )}
      </button>

    </div>
  );
};

export default ChatBot;
