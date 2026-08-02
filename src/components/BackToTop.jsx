import React, { useState, useEffect } from 'react';
import { ChevronUp, MessageCircle } from 'lucide-react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3 items-center">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] flex items-center justify-center text-white transition-all transform hover:scale-105 hover:-translate-y-1 relative group"
      >
        <MessageCircle className="w-5 h-5 fill-white stroke-[0]" />
        {/* Tooltip */}
        <span className="absolute left-14 px-3 py-1.5 rounded-lg bg-[#0B1120] border border-white/5 text-[9px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          WhatsApp Direct
        </span>
      </a>

      {/* Back to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="relative w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-white transition-all transform hover:scale-105"
        >
          {/* Scroll progress circle */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="transparent"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="2"
            />
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="transparent"
              stroke="#00E5FF"
              strokeWidth="2"
              strokeDasharray={2 * Math.PI * 22}
              strokeDashoffset={2 * Math.PI * 22 * (1 - scrollProgress / 100)}
              strokeLinecap="round"
            />
          </svg>
          <ChevronUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default BackToTop;
