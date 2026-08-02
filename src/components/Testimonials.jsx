import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star, GraduationCap, Briefcase } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 0,
      name: 'Aditya Sharma',
      role: 'Placed as AI Engineer at Infosys',
      type: 'student',
      quote: 'Apex AI Labs completely transformed my coding path. I joined the Generative AI course. The practical projects (building LangChain agents) helped me clear the technical interview. Mohali needed a place like this.',
      tag: 'PLACEMENT STORY',
      icon: GraduationCap,
      color: 'text-brand-secondary'
    },
    {
      id: 1,
      name: 'Sarah Mendis',
      role: 'Product Director at RentFlow SaaS',
      type: 'client',
      quote: 'We commissioned Apex AI Labs to build our machine learning automated valuation models. The team shipped modular, secure, and clean code that optimized our booking flow by 42%. Truly top-tier.',
      tag: 'CLIENT REVIEWS',
      icon: Briefcase,
      color: 'text-brand-primary'
    },
    {
      id: 2,
      name: 'Harpreet Singh',
      role: 'Placed as React Developer at Cognizant',
      type: 'student',
      quote: 'The small batch size (only 12 in my batch) meant that the mentors spent time reviewing my GitHub commits. I learned how to set up AWS pipelines and write secure React architectures. Highly recommended.',
      tag: 'PLACEMENT STORY',
      icon: GraduationCap,
      color: 'text-emerald-400'
    },
    {
      id: 3,
      name: 'Vikramjit Singh',
      role: 'Founder of AgriConnect India',
      type: 'client',
      quote: 'I needed a modern mobile app with machine learning prediction models. Apex AI Labs compiled our React Native interfaces and backend APIs. They are highly responsive, modern, and professional.',
      tag: 'CLIENT REVIEWS',
      icon: Briefcase,
      color: 'text-orange-400'
    }
  ];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background radial flare */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Success & Reviews
          </h2>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-gray-100 mb-4">
            Testimonials & Placements
          </h3>
          <p className="text-xs text-gray-500">
            Hear from our corporate development clients and students who entered top IT careers through our Mohali training division.
          </p>
        </div>

        {/* Carousel Area */}
        <div className="relative">
          
          {/* Main Card */}
          <div className="glass-panel p-8 sm:p-12 rounded-3xl shadow-2xl relative overflow-hidden min-h-[300px] flex flex-col justify-between animate-fade-in" key={activeIndex}>
            
            {/* Quote Icon */}
            <div className="absolute top-6 right-8 text-stone-900/5 pointer-events-none">
              <Quote className="w-24 h-24 stroke-[1]" />
            </div>

            <div>
              {/* Type tag */}
              <div className="flex items-center gap-2 mb-6">
                {React.createElement(testimonials[activeIndex].icon, { className: `w-4 h-4 ${testimonials[activeIndex].color}` })}
                <span className="text-[10px] font-bold tracking-widest uppercase text-gray-500">
                  {testimonials[activeIndex].tag}
                </span>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed italic mb-8 max-w-2xl relative z-10">
                "{testimonials[activeIndex].quote}"
              </p>
            </div>

            {/* Author details */}
            <div className="flex items-center justify-between border-t border-stone-200/50 pt-6">
              <div>
                <h4 className="text-sm font-bold text-gray-100 font-heading">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {testimonials[activeIndex].role}
                </p>
              </div>
            </div>

          </div>

          {/* Controls */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary hover:border-brand-secondary transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary hover:border-brand-secondary transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
