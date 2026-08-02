import React, { useState } from 'react';
import { Users, Code, Cpu, Award, Zap, HeartHandshake, Compass, GraduationCap, CheckCircle } from 'lucide-react';

const WhyChooseUs = () => {
  const [activeReason, setActiveReason] = useState(0);

  const reasons = [
    {
      id: 0,
      title: 'Industry Experts as Mentors',
      icon: Users,
      color: 'text-brand-secondary',
      tagline: 'Learn directly from senior system architects.',
      desc: 'Our classes are designed and delivered by engineers who have worked in high-growth companies. You get real practical guidance, code reviews, and architectural training, not academic theories.',
      bullets: ['1-on-1 code architecture review', 'Live debug sessions', 'Mock whiteboard technical reviews']
    },
    {
      id: 1,
      title: '100% Practical & Live Projects',
      icon: Code,
      color: 'text-brand-primary',
      tagline: 'We do not run local-host server tutorials.',
      desc: 'All our training candidates write deployment pipelines. You compile your software systems, deploy database migrations to AWS staging, and configure real SSL security headers.',
      bullets: ['AWS EC2/Vercel live deployment', 'Real MongoDB cloud instances', 'Full API documentation deliverables']
    },
    {
      id: 2,
      title: 'AI-Enhanced Curriculum',
      icon: Cpu,
      color: 'text-emerald-400',
      tagline: 'The only AI-first syllabus in Punjab.',
      desc: 'We incorporate artificial intelligence tools at every step. You learn how to prompt LLMs for coding efficiency, integrate HuggingFace transformers, build vector embedding indexes, and deploy AI assistants.',
      bullets: ['GitHub Copilot setup optimization', 'LangChain multi-agent deployment', 'Vector search database configurations']
    },
    {
      id: 3,
      title: 'Assured Internship Integration',
      icon: Award,
      color: 'text-orange-400',
      tagline: 'Walk out with work experience, not just certificates.',
      desc: 'Qualified candidates transition directly into the Apex AI Labs development division. Work on actual client deliverables, join daily standups, and earn a certified internship reference letter.',
      bullets: ['Daily developer standup workflows', 'Direct client staging code access', 'Signed internship reference letter']
    },
    {
      id: 4,
      title: 'Small Batch Size (Max 15)',
      icon: Compass,
      color: 'text-pink-400',
      tagline: 'Individual mentorship is our baseline priority.',
      desc: 'We cap all professional training batches at 15 candidates. This ensures that every developer gets dedicated desk attention, personalized code inspection, and direct resume reviews.',
      bullets: ['Maximum 15 candidates per batch', 'Customized learning pacing', 'Weekly progress reporting reviews']
    },
    {
      id: 5,
      title: 'Guaranteed Placement Support',
      icon: HeartHandshake,
      color: 'text-blue-400',
      tagline: 'We bridge your pipeline directly to top companies.',
      desc: 'Our placement cell is connected with major MNCs and startups in Mohali, Noida, and Bangalore. We prepare your GitHub portfolio, optimize your LinkedIn profile, and schedule interviews.',
      bullets: ['Figma portfolio review checkpoints', 'Tailored mock technical dry-runs', 'Priority access to placement drives']
    }
  ];

  return (
    <section id="why-us" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      {/* Background flares */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] rounded-full bg-brand-secondary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Why Choose Apex
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            The Apex AI Labs Differentiator
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Timeline Interaction Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: List of items */}
          <div className="lg:col-span-6 space-y-4">
            {reasons.map((item) => {
              const Icon = item.icon;
              const isActive = activeReason === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveReason(item.id)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-brand-primary/10 border-brand-primary/45 shadow-[0_0_20px_rgba(108,99,255,0.05)] text-gray-100'
                      : 'bg-stone-500/5 border-stone-200/20 text-gray-500 hover:border-stone-300'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl bg-stone-500/5 border border-stone-200/20 ${isActive ? item.color : 'text-gray-500'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-bold block">{item.title}</span>
                  </div>
                  {isActive && (
                    <div className="h-2 w-2 rounded-full bg-brand-secondary" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Column: Display detailed explanation */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-2xl relative overflow-hidden min-h-[400px] flex flex-col justify-between animate-fade-in" key={activeReason}>
              
              {/* Decorative top glow */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-primary to-brand-secondary" />
              
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20`}>
                    {React.createElement(reasons[activeReason].icon, { className: `w-6 h-6 ${reasons[activeReason].color}` })}
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Core Advantage</span>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-gray-100">
                      {reasons[activeReason].title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs text-brand-secondary font-semibold uppercase tracking-wider mb-4">
                  {reasons[activeReason].tagline}
                </p>

                <p className="text-sm text-gray-600 leading-relaxed mb-8">
                  {reasons[activeReason].desc}
                </p>
              </div>

              {/* Bullet features */}
              <div className="space-y-3 pt-6 border-t border-stone-200/50">
                {reasons[activeReason].bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs text-gray-700">
                    <CheckCircle className="w-4 h-4 text-brand-secondary shrink-0" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
