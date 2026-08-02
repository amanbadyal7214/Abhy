import React, { useState } from 'react';
import { Brain, Send, CheckCircle } from 'lucide-react';

const LinkedinIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const GithubIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

const TwitterIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subbed, setSubbed] = useState(false);

  const handleSub = (e) => {
    e.preventDefault();
    setSubbed(true);
    setTimeout(() => {
      setSubbed(false);
      setEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-[#FAF8F5] border-t border-stone-200 pt-20 pb-10 relative overflow-hidden">
      {/* Accent flare */}
      <div className="absolute bottom-[-10%] left-[-15%] w-[400px] h-[400px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
        
        {/* Column 1: Info */}
        <div className="md:col-span-4 space-y-6">
          <a href="#hero" className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary p-[1px]">
              <div className="w-full h-full bg-white rounded-lg flex items-center justify-center">
                <Brain className="w-4 h-4 text-brand-secondary" />
              </div>
            </div>
            <span className="font-heading text-lg font-bold tracking-tight text-gray-100">
              APEX <span className="text-gradient">AI LABS</span>
            </span>
          </a>
          
          <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
            Mohali's first AI-based IT development & training hub. Designing future-ready software systems and preparing developers to engineer the AI revolution.
          </p>

          <div className="flex gap-3">
            {[
              { icon: LinkedinIcon, href: '#' },
              { icon: GithubIcon, href: '#' },
              { icon: TwitterIcon, href: '#' }
            ].map((soc, index) => {
              const Icon = soc.icon;
              return (
                <a
                  key={index}
                  href={soc.href}
                  className="p-2 rounded-xl bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-secondary hover:bg-stone-500/10 hover:border-brand-secondary/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="md:col-span-2">
          <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-5">Enterprise Services</h4>
          <ul className="space-y-3 text-xs text-gray-400">
            {['AI Development', 'Custom Software', 'MERN Stack', 'Mobile Applications', 'Cloud & DevOps'].map((item) => (
              <li key={item}>
                <a href="#services" className="hover:text-brand-secondary transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Academy Courses */}
        <div className="md:col-span-2">
          <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-5">Academy Tracks</h4>
          <ul className="space-y-3 text-xs text-gray-400">
            {['Generative AI', 'Machine Learning', 'Full Stack React', 'Python Programming', 'Cyber Security'].map((item) => (
              <li key={item}>
                <a href="#courses" className="hover:text-brand-secondary transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-5">Lab Newsletter</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            Get monthly technical teardowns and updates on Mohali batch timings directly.
          </p>

          {subbed ? (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-2 animate-fade-in">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Subscription logged. Thank you!</span>
            </div>
          ) : (
            <form onSubmit={handleSub} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="architects@company.com"
                className="flex-1 px-4 py-3 rounded-xl bg-stone-500/5 border border-stone-200/50 text-xs text-gray-100 placeholder-gray-400 focus:outline-none focus:border-brand-secondary transition-colors"
              />
              <button
                type="submit"
                className="p-3 rounded-xl bg-brand-primary text-white hover:bg-brand-secondary hover:shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 border-t border-stone-200/50 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[10px] text-gray-500 tracking-wider">
          © {new Date().getFullYear()} APEX AI LABS. ALL SYSTEM SPECIFICATIONS SECURED.
        </span>
        <div className="flex gap-6 text-[10px] text-gray-500 tracking-wider">
          <a href="#" className="hover:text-brand-primary transition-colors">PRIVACY CODE</a>
          <a href="#" className="hover:text-brand-primary transition-colors">NDA COMPLIANCE</a>
          <a href="#" className="hover:text-brand-primary transition-colors">REGISTRATION DETAILS</a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
