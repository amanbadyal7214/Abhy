import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ParticlesBg from './components/ParticlesBg';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import About from './components/About';
import Services from './components/Services';
import AICalculator from './components/AICalculator';
import Showcase from './components/Showcase';
import Courses from './components/Courses';
import CourseQuiz from './components/CourseQuiz';
import WhyChooseUs from './components/WhyChooseUs';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Stats from './components/Stats';
import Blog from './components/Blog';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import BackToTop from './components/BackToTop';
import { Cpu, X, Sparkles, CheckCircle } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [selectedCourseTitle, setSelectedCourseTitle] = useState('');
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // Global mouse move spotlight tracker
  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  // Loading Screen Count-up
  useEffect(() => {
    let currentPercent = 0;
    const interval = setInterval(() => {
      currentPercent += Math.floor(Math.random() * 8) + 3;
      if (currentPercent >= 100) {
        currentPercent = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsLoading(false);
        }, 600);
      }
      setLoadPercentage(currentPercent);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleEnrollClick = (courseTitle) => {
    setSelectedCourseTitle(courseTitle);
    setIsDemoModalOpen(true);
  };

  const handleDemoSubmit = (e) => {
    e.preventDefault();
    setDemoSubmitted(true);
    setTimeout(() => {
      setDemoSubmitted(false);
      setIsDemoModalOpen(false);
      setSelectedCourseTitle('');
    }, 3000);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF6EE]">
        <div className="relative flex items-center justify-center w-24 h-24 mb-6">
          <div className="absolute inset-0 rounded-full border border-brand-primary/20" />
          <div className="absolute inset-0 rounded-full border-t-2 border-brand-secondary animate-spin" />
          <Cpu className="w-8 h-8 text-brand-secondary animate-pulse" />
        </div>
        <h2 className="font-heading text-lg font-bold text-stone-900 tracking-widest uppercase mb-1">
          Apex AI Labs
        </h2>
        <span className="text-xs text-brand-secondary font-semibold font-heading tracking-widest">
          SYSTEM SPECIFICATIONS LOADING {loadPercentage}%
        </span>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden text-gray-100 selection:bg-brand-primary/30">
      
      {/* Background Layer */}
      <ParticlesBg />

      {/* Main Container */}
      <div className="relative z-10">
        
        {/* Sticky Navbar */}
        <Navbar
          onOpenDemoModal={() => setIsDemoModalOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />

        {/* Layout Sections */}
        <Hero
          onOpenDemoModal={() => setIsDemoModalOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />
        
        <TrustedBy />
        
        <About />
        
        <Services />
        
        <Showcase />
        
        <Courses onEnroll={handleEnrollClick} />
        
        <CourseQuiz onEnroll={handleEnrollClick} />
        
        <WhyChooseUs />
        
        <Portfolio />
        
        <Process />
        
        <Testimonials />
        
        <Team />
        
        <Stats />
        
        <Blog />
        
        <FAQ />
        
        <Contact />
        
        <Footer />

      </div>

      {/* Floating Interactive Assistants */}
      <ChatBot />
      <BackToTop />

      {/* Service Budget Estimator Drawer Modal */}
      <AICalculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />

      {/* Book Demo Popup Modal */}
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#FAF8F5]/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-md rounded-3xl border border-stone-200 overflow-hidden relative shadow-2xl animate-scale-up">
            <div className="h-1.5 w-full bg-gradient-to-r from-brand-primary to-brand-secondary" />

            <button
              onClick={() => {
                setIsDemoModalOpen(false);
                setSelectedCourseTitle('');
              }}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-500/5 border border-stone-200 text-gray-400 hover:text-brand-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              {demoSubmitted ? (
                <div className="py-10 text-center animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-stone-900 mb-2">Slot Scheduled</h4>
                  <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                    Check your email inbox for authorization keys and calendar event attachments.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleDemoSubmit} className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-brand-primary/20 text-brand-primary">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-stone-900">
                        {selectedCourseTitle ? 'Request Curriculum' : 'Schedule Demo'}
                      </h3>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                        {selectedCourseTitle ? `COURSE: ${selectedCourseTitle}` : '1-on-1 Consultation'}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Candidate Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-500/5 border border-stone-200 text-xs text-white focus:outline-none focus:border-brand-secondary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Communication Email</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-500/5 border border-stone-200 text-xs text-white focus:outline-none focus:border-brand-secondary transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[9px] font-bold uppercase tracking-wider text-gray-400 block mb-1.5">Mobile Contact (WhatsApp)</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-500/5 border border-stone-200 text-xs text-white focus:outline-none focus:border-brand-secondary transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary font-bold text-xs text-white shadow-lg hover:shadow-[0_0_15px_rgba(108,99,255,0.4)] transition-all"
                  >
                    Confirm Booking Slot
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
