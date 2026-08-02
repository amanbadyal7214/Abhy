import React from 'react';
import { Brain, Award, Sparkles } from 'lucide-react';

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

const Team = () => {
  const members = [
    {
      name: 'Aman Bhardwaj',
      role: 'Founder & Chief AI Architect',
      desc: 'Formulates technical strategies, oversees customized model setups, and guides internship cohorts.',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80', // Replace with neutral premium stock portrait
      founder: true,
      linkedin: '#',
      github: '#',
      icon: Brain,
      color: 'text-brand-secondary'
    },
    {
      name: 'Devraj Singh',
      role: 'Lead Full-Stack Developer',
      desc: 'Expert in React, Node.js, and high-performance server configurations.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      founder: false,
      linkedin: '#',
      github: '#',
      icon: Award,
      color: 'text-brand-primary'
    },
    {
      name: 'Rohan Sharma',
      role: 'Head of Developer Training',
      desc: 'Leads structured DSA, Java Spring Boot, and cloud computing training batches.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      founder: false,
      linkedin: '#',
      github: '#',
      icon: Sparkles,
      color: 'text-emerald-400'
    }
  ];

  return (
    <section id="team" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      {/* Glow assets */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-brand-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Core Brains
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Meet the Tech Architects
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
          {members.map((member) => (
            <div
              key={member.name}
              className={`glass-panel rounded-3xl border transition-all duration-500 overflow-hidden flex flex-col justify-between group shadow-xl ${
                member.founder
                  ? 'border-brand-secondary/35 shadow-[0_0_25px_rgba(0,229,255,0.1)] relative md:scale-[1.03] z-10'
                  : 'border-stone-200/20 hover:border-stone-300'
              }`}
            >
              {/* Founder Header Badge */}
              {member.founder && (
                <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-brand-secondary text-[8px] font-bold text-white flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> FOUNDER & ARCHITECT
                </div>
              )}

              {/* Portrait Image */}
              <div className="relative h-[280px] overflow-hidden bg-white/5">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.8]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
              </div>

              {/* Profile details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {React.createElement(member.icon, { className: `w-4 h-4 ${member.color}` })}
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">
                      {member.role}
                    </span>
                  </div>
                  
                  <h3 className="font-heading text-lg font-bold text-gray-100 mb-3">
                    {member.name}
                  </h3>
                  
                  <p className="text-xs text-gray-400 leading-relaxed mb-6">
                    {member.desc}
                  </p>
                </div>

                {/* Social links */}
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200/50">
                  <a
                    href={member.linkedin}
                    className="p-2 rounded-xl bg-stone-500/5 text-gray-400 hover:text-brand-secondary hover:bg-stone-500/10 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={member.github}
                    className="p-2 rounded-xl bg-stone-500/5 text-gray-400 hover:text-brand-secondary hover:bg-stone-500/10 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;
