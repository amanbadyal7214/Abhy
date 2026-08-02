import React from 'react';
import { Target, Compass, Sparkles, ShieldCheck, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/2 left-[-10%] w-[450px] h-[450px] rounded-full bg-brand-primary/10 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            About Apex AI Labs
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Leading Mohali's AI Revolution
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Who We Are & Story */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl hover:border-brand-secondary/30 transition-all duration-500 shadow-2xl relative overflow-hidden group">
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-secondary/10 rounded-full blur-2xl group-hover:bg-brand-secondary/20 transition-all" />
              
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-brand-secondary/20 text-brand-secondary">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-100">Who We Are</h3>
              </div>
              
              <p className="text-gray-400 leading-relaxed mb-6">
                Apex AI Labs was founded as a high-end IT Development and Professional Training agency. We are the <span className="text-gray-100 font-semibold">first dedicated AI-first company in Mohali</span>. We design high-performance, custom LLM solutions, machine learning models, and standard web & mobile applications for companies worldwide.
              </p>
              
              <p className="text-gray-400 leading-relaxed">
                Parallelly, we run premium training courses to bridge the deep skill gap in machine learning, GenAI, and MERN stack engineering. We educate software engineers, students, and businesses on how to deploy real-world AI applications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Why Mohali Card */}
              <div className="glass-panel p-8 rounded-2xl hover:border-brand-primary/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-brand-primary/20 text-brand-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold font-heading text-gray-100">Why Mohali?</h4>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Mohali is emerging as India's next premier IT hub. However, traditional training centers still teach outdated concepts. Apex AI Labs was established here to bring advanced AI technologies directly to the regional ecosystem.
                </p>
              </div>

              {/* Value Proposition */}
              <div className="glass-panel p-8 rounded-2xl hover:border-[#FF5E62]/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-[#FF5E62]/20 text-[#FF5E62]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold font-heading text-gray-100">Why We Started</h4>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We started with a vision: to combine elite enterprise IT development with structured, practical developer internships, preparing the next generation of engineers for the AI era.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Mission & Vision */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-full justify-between">
            {/* Vision Card */}
            <div className="glass-panel p-8 rounded-3xl hover:border-brand-primary/30 transition-all duration-500 flex-1 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-brand-primary/20 text-brand-primary">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-primary mb-1">Our Outlook</h4>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-100">Our Vision</h3>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                To position Mohali as a key node in the global artificial intelligence landscape. We seek to cultivate local technical excellence that matches Vercel-like efficiency, Apple-like aesthetics, and OpenAI-level innovation.
              </p>
            </div>

            {/* Mission Card */}
            <div className="glass-panel p-8 rounded-3xl hover:border-brand-secondary/30 transition-all duration-500 flex-1 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-32 h-32 bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none" />
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-brand-secondary/20 text-brand-secondary">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-secondary mb-1">Our Target</h4>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-gray-100">Our Mission</h3>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed text-sm">
                To build high-value, bespoke AI tools for enterprise clients, and to offer placement-backed training programs. Every client gets flawless, production-ready code; every student works on live deployment environments.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
