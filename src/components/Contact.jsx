import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, GraduationCap, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'client',
    interest: 'AI Development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', type: 'client', interest: 'AI Development', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow blobbing */}
      <div className="absolute top-[40%] left-[-10%] w-[450px] h-[450px] rounded-full bg-brand-primary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Get In Touch
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Initiate Your AI Journey
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Details & Global Network Mock Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            
            {/* Contact details */}
            <div className="space-y-6">
              <h3 className="font-heading text-xl font-bold text-gray-100 mb-4">Office Coordinates</h3>
              
              {[
                { icon: MapPin, label: 'Headquarters', val: 'Apex AI Labs, Phase 8B, Industrial Area, Sector 74, Mohali, Punjab, India' },
                { icon: Phone, label: 'Consultation Hotline', val: '+91 98765 43210 (Mon-Sat, 9AM-6PM)' },
                { icon: Mail, label: 'Secured Email Channel', val: 'architects@apexailabs.com' }
              ].map((det, index) => {
                const Icon = det.icon;
                return (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20 text-brand-secondary shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                        {det.label}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                        {det.val}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Glowing Map Mock */}
            <div className="glass-panel p-6 rounded-3xl shadow-xl relative overflow-hidden flex-1 flex flex-col justify-between min-h-[250px]">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-secondary/5 rounded-full blur-xl" />
              
              <div>
                <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest block mb-1">
                  GLOBAL NETWORK NODE
                </span>
                <h4 className="font-heading text-sm font-bold text-gray-100 mb-4">
                  Mohali Hub → Global Delivery
                </h4>
              </div>

              {/* Simple aesthetic network map drawing */}
              <div className="relative h-[120px] w-full border border-stone-200 rounded-xl bg-stone-500/5 flex items-center justify-center">
                {/* Node Mohali */}
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary animate-pulse shadow-[0_0_10px_#00E5FF]" />
                  <span className="text-[8px] text-brand-secondary mt-1 font-bold">MOHALI (HQ)</span>
                </div>
                
                {/* Global Nodes */}
                {[
                  { top: '20%', left: '70%', label: 'US OFFICE' },
                  { top: '65%', left: '80%', label: 'APAC HUB' },
                  { top: '30%', left: '15%', label: 'EMEA STAGE' }
                ].map((node, idx) => (
                  <div key={idx} className="absolute" style={{ top: node.top, left: node.left }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                    <span className="text-[7px] text-gray-500 mt-1 block font-medium">{node.label}</span>
                  </div>
                ))}

                {/* SVG connection lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  <path d="M 120 60 Q 180 30 220 30" fill="none" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" strokeDasharray="3,3" />
                  <path d="M 120 60 Q 180 80 250 85" fill="none" stroke="rgba(0, 229, 255, 0.2)" strokeWidth="1" strokeDasharray="3,3" />
                  <path d="M 120 60 Q 80 40 50 42" fill="none" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="1" strokeDasharray="3,3" />
                </svg>
              </div>

              <span className="text-[9px] text-gray-500 block leading-tight">
                Secure, end-to-end global collaboration models with full NDA guidelines.
              </span>
            </div>

          </div>

          {/* Right Column: Glassmorphic Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl shadow-2xl relative">
              
              {submitted ? (
                <div className="py-16 text-center animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-gray-100 mb-2">Message Shipped Successfully</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                    Our technical architects have logged your specifications. A scheduled coordinator will reach out to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Selector tabs */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-stone-500/5 rounded-xl border border-stone-200/20">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: 'client', interest: 'AI Development' })}
                      className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        formData.type === 'client'
                          ? 'bg-brand-primary text-white shadow-lg'
                          : 'text-gray-400 hover:text-brand-primary'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Start Project
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, type: 'student', interest: 'Artificial Intelligence' })}
                      className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        formData.type === 'student'
                          ? 'bg-brand-secondary text-white shadow-lg'
                          : 'text-gray-400 hover:text-brand-primary'
                      }`}
                    >
                      <GraduationCap className="w-3.5 h-3.5" /> Enquire Course
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-stone-500/5 border border-stone-200/50 text-xs text-gray-100 placeholder-gray-400 focus:outline-none focus:border-brand-secondary transition-colors"
                      />
                    </div>
                    {/* Email */}
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-stone-500/5 border border-stone-200/50 text-xs text-gray-100 placeholder-gray-400 focus:outline-none focus:border-brand-secondary transition-colors"
                      />
                    </div>
                  </div>

                  {/* Interest Option */}
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                      {formData.type === 'client' ? 'Service of Interest' : 'Course of Interest'}
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-stone-500/5 border border-stone-200/50 text-xs text-gray-100 focus:outline-none focus:border-brand-secondary transition-colors appearance-none"
                    >
                      {formData.type === 'client' ? (
                        <>
                          <option value="AI Development" className="bg-white text-gray-900">AI Development</option>
                          <option value="Custom Software" className="bg-white text-gray-900">Custom Software</option>
                          <option value="Web Development" className="bg-white text-gray-900">Web Development</option>
                          <option value="Mobile App Development" className="bg-white text-gray-900">Mobile App Development</option>
                          <option value="Cloud Solutions" className="bg-white text-gray-900">Cloud Solutions</option>
                          <option value="UI/UX Design" className="bg-white text-gray-900">UI/UX Design</option>
                        </>
                      ) : (
                        <>
                          <option value="Artificial Intelligence" className="bg-white text-gray-900">Artificial Intelligence</option>
                          <option value="Generative AI" className="bg-white text-gray-900">Generative AI</option>
                          <option value="Machine Learning" className="bg-white text-gray-900">Machine Learning</option>
                          <option value="MERN Stack" className="bg-white text-gray-900">MERN Stack</option>
                          <option value="Python" className="bg-white text-gray-900">Python</option>
                          <option value="Cyber Security" className="bg-white text-gray-900">Cyber Security</option>
                        </>
                      )}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-2">Requirements Description</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows="4"
                      placeholder={
                        formData.type === 'client'
                          ? 'Describe your project scope, budget details, or technical parameters...'
                          : 'Tell us about your background, career targets, or batch schedule preferences...'
                      }
                      className="w-full px-4 py-3 rounded-xl bg-stone-500/5 border border-stone-200/50 text-xs text-gray-100 placeholder-gray-400 focus:outline-none focus:border-brand-secondary transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-primary via-[#E11D48] to-brand-secondary font-bold text-xs text-white shadow-lg hover:shadow-[0_0_20px_rgba(210,20,58,0.2)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <span>Deploy Message Specs</span>
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
