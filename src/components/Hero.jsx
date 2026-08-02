import React from 'react';
import { ArrowRight, Play, Award, CheckCircle, Briefcase, GraduationCap, Cpu } from 'lucide-react';
import FluidCanvas from './FluidCanvas';

const Hero = ({ onOpenDemoModal, onOpenCalculator }) => {
  return (
    <section id="hero" className="relative min-h-screen pt-36 pb-20 flex items-center justify-center overflow-hidden">

      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/make_a_video_for_a_it_company.mp4" type="video/mp4" />
        </video>
        {/* Dark gradient overlay for video readability and bottom transition */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#FAF8F5] z-0" />
      </div>

      {/* Interactive mouse fluid trail simulation canvas */}
      <FluidCanvas />

      {/* Decorative Blur Spotlight */}
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] rounded-full bg-brand-secondary/5 blur-[80px] pointer-events-none animate-pulse-slow z-0" />
      <div className="absolute top-[50%] left-[-5%] w-[400px] h-[400px] rounded-full bg-brand-primary/10 blur-[90px] pointer-events-none animate-float z-0" />

      {/* Floating Pill Left Top */}
      <div className="absolute top-[28%] left-[5%] xl:left-[8%] p-3 rounded-2xl bg-black/35 backdrop-blur-md border border-white/10 shadow-2xl hidden xl:flex items-center gap-3 animate-float pointer-events-none z-20">
        <div className="p-2 rounded-lg bg-red-500/20 text-brand-primary flex items-center justify-center">
          <CheckCircle className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xs font-bold text-white">100% Success Rate</div>
          <div className="text-[10px] text-white/60">Proven Deliveries</div>
        </div>
      </div>

      {/* Floating Pill Left Bottom */}
      <div className="absolute bottom-[18%] left-[4%] xl:left-[7%] p-3 rounded-2xl bg-black/35 backdrop-blur-md border border-white/10 shadow-2xl hidden xl:flex items-center gap-3 animate-float-delayed pointer-events-none z-20">
        <div className="p-2 rounded-lg bg-white/10 text-white flex items-center justify-center">
          <GraduationCap className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xs font-bold text-white">Avg. 5 min read</div>
          <div className="text-[10px] text-white/60">IT Lab Insights</div>
        </div>
      </div>

      {/* Floating Pill Right */}
      <div className="absolute top-[46%] right-[5%] xl:right-[8%] p-3 rounded-2xl bg-black/35 backdrop-blur-md border border-white/10 shadow-2xl hidden xl:flex items-center gap-3 animate-float pointer-events-none z-20">
        <div className="p-2 rounded-lg bg-red-950/20 text-brand-secondary flex items-center justify-center">
          <Cpu className="w-5 h-5" />
        </div>
        <div>
          <div className="text-xs font-bold text-white">24h Response Time</div>
          <div className="text-[10px] text-white/60">Active Consultation</div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center justify-center text-center relative z-10">

        {/* Partner Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/10 shadow-sm mb-8 animate-fade-in">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-primary"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
            Partnering with founders and developers to build the AI future.
          </span>
        </div>

        {/* Heading */}
        <h1 className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] max-w-4xl mx-auto">
          We Architect The <span className="font-serif italic font-light text-brand-primary">Systems</span> That Power Future Giants
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl mx-auto">
          High-performance full-stack development, cloud-native infrastructure, and premium UI/UX designed to scale from MVP to Enterprise.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md mx-auto mb-16">
          <button
            onClick={onOpenCalculator}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-brand-primary via-[#E11D48] to-brand-secondary font-bold text-white shadow-lg hover:shadow-[0_0_30px_rgba(210,20,58,0.25)] transition-all flex items-center justify-center gap-2 group w-full sm:w-auto cursor-pointer"
          >
            Start Your Build
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#courses"
            className="px-8 py-4 rounded-full border border-white/20 bg-white/10 font-bold text-white hover:bg-white/20 hover:border-white/30 transition-all flex items-center justify-center gap-2 group w-full sm:w-auto"
          >
            View Our Ecosystem
          </a>
        </div>



      </div>
    </section>
  );
};

// Simple brain icon helper for local import (kept for backwards compatibility if referenced)
const Brain = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
    <path d="M12 5v14" />
    <path d="M12 12h6" />
    <path d="M12 12H6" />
  </svg>
);

export default Hero;
