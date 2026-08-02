import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Brain, Cpu, Globe, Smartphone, Shield, BarChart3, Database } from 'lucide-react';

const Navbar = ({ onOpenDemoModal, onOpenCalculator }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services', hasMega: true, megaType: 'services' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Courses', href: '#courses', hasMega: true, megaType: 'courses' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Blog', href: '#blog' },
    { name: 'FAQ', href: '#faq' },
  ];

  const serviceMegaItems = [
    { title: 'AI Development', desc: 'Custom LLMs, neural networks & smart agents.', icon: Brain, color: 'text-brand-secondary' },
    { title: 'Custom Software', desc: 'Enterprise business applications tailored for scale.', icon: Cpu, color: 'text-brand-primary' },
    { title: 'Web & MERN Stack', desc: 'Full-stack next-generation responsive web apps.', icon: Globe, color: 'text-emerald-400' },
    { title: 'Mobile & React Native', desc: 'Premium cross-platform native iOS & Android applications.', icon: Smartphone, color: 'text-orange-400' },
  ];

  const courseMegaItems = [
    { title: 'Artificial Intelligence', desc: 'Machine Learning, Deep Learning, & GenAI.', icon: Brain, color: 'text-brand-secondary' },
    { title: 'Full Stack MERN', desc: 'Industry grade React, Node.js, and DB training.', icon: Globe, color: 'text-emerald-400' },
    { title: 'Cyber Security', desc: 'Ethical hacking & modern systems protection.', icon: Shield, color: 'text-red-400' },
    { title: 'Cloud Computing & DevOps', desc: 'AWS, Azure, Docker, and CI/CD pipelines.', icon: Database, color: 'text-brand-primary' },
  ];

  const toggleMegaMenu = (menuName) => {
    if (activeMenu === menuName) {
      setActiveMenu(null);
    } else {
      setActiveMenu(menuName);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200 py-3 shadow-lg shadow-stone-200/20'
        : 'bg-transparent py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-secondary p-[1px] group-hover:scale-105 transition-transform duration-300">
            <div className={`w-full h-full rounded-xl flex items-center justify-center transition-colors duration-300 ${isScrolled ? 'bg-white border border-stone-200/50' : 'bg-black/30 backdrop-blur-md border border-white/10'
              }`}>
              <Brain className={`w-5 h-5 group-hover:rotate-12 transition-all duration-500 ${isScrolled ? 'text-brand-primary' : 'text-white'}`} />
            </div>
            {/* Soft background glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-xl blur-md opacity-40 group-hover:opacity-85 transition-opacity" />
          </div>
          <span className={`font-heading text-xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-gray-100' : 'text-white'}`}>
            APEX <span className="text-gradient">AI LABS</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => link.hasMega && setActiveMenu(link.megaType)}
              onMouseLeave={() => link.hasMega && setActiveMenu(null)}
            >
              <a
                href={link.href}
                className={`font-medium text-sm tracking-wide transition-colors flex items-center gap-1 py-2 ${isScrolled ? 'text-stone-700 hover:text-brand-primary' : 'text-white/85 hover:text-white'
                  }`}
              >
                {link.name}
                {link.hasMega && (
                  <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-300" />
                )}
              </a>

              {/* Mega Dropdown Menu */}
              {link.hasMega && activeMenu === link.megaType && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[550px] mt-1 p-5 rounded-2xl glass-panel shadow-2xl animate-fade-in grid grid-cols-2 gap-4">
                  <div className="col-span-2 mb-2 pb-2 border-b border-stone-200 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-secondary">
                      Featured {link.name}
                    </span>
                    <a
                      href={link.href}
                      className="text-xs text-gray-400 hover:text-brand-secondary transition-colors"
                      onClick={() => setActiveMenu(null)}
                    >
                      View All
                    </a>
                  </div>

                  {(link.megaType === 'services' ? serviceMegaItems : courseMegaItems).map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.title}
                        href={link.href}
                        onClick={() => setActiveMenu(null)}
                        className="flex gap-3 p-3 rounded-xl hover:bg-stone-500/5 transition-colors group/item"
                      >
                        <div className={`p-2 rounded-lg bg-stone-500/5 flex items-center justify-center h-10 w-10 ${item.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-gray-100 group-hover/item:text-brand-secondary transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={onOpenCalculator}
            className={`text-sm font-medium transition-colors cursor-pointer ${isScrolled ? 'text-stone-700 hover:text-brand-primary' : 'text-white/85 hover:text-white'
              }`}
          >
            Cost Estimator
          </button>

          <button
            onClick={onOpenDemoModal}
            className="relative px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-brand-primary to-[#B91C1C] hover:shadow-[0_0_20px_rgba(210,20,58,0.2)] transition-all overflow-hidden group cursor-pointer"
          >
            <span className="relative z-10">Book Free Demo</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#B91C1C] to-brand-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`lg:hidden p-2 rounded-lg transition-all cursor-pointer ${isScrolled
              ? 'text-stone-700 border border-stone-200 bg-stone-500/5 hover:text-brand-primary'
              : 'text-white border border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20'
            }`}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] z-40 bg-[#FAF8F5]/95 backdrop-blur-xl border-t border-stone-200 py-8 px-6 animate-fade-in flex flex-col gap-6 overflow-y-auto max-h-[calc(100vh-60px)]">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-stone-200 pb-4">
                <div
                  className="flex items-center justify-between text-lg font-medium text-gray-100 cursor-pointer"
                  onClick={() => link.hasMega ? toggleMegaMenu(link.megaType) : setIsOpen(false)}
                >
                  {link.hasMega ? (
                    <span>{link.name}</span>
                  ) : (
                    <a href={link.href}>{link.name}</a>
                  )}
                  {link.hasMega && (
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${activeMenu === link.megaType ? 'rotate-180 text-brand-secondary' : 'text-gray-400'
                        }`}
                    />
                  )}
                </div>

                {/* Mobile Sub-Mega List */}
                {link.hasMega && activeMenu === link.megaType && (
                  <div className="mt-4 grid gap-3 pl-4 animate-fade-in">
                    {(link.megaType === 'services' ? serviceMegaItems : courseMegaItems).map((item) => {
                      const Icon = item.icon;
                      return (
                        <a
                          key={item.title}
                          href={link.href}
                          onClick={() => {
                            setIsOpen(false);
                            setActiveMenu(null);
                          }}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-stone-500/5"
                        >
                          <div className={`p-1.5 rounded bg-stone-500/5 ${item.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-gray-100">{item.title}</div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-auto">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenCalculator();
              }}
              className="py-3 rounded-xl border border-stone-200 text-center font-medium text-gray-100 hover:bg-stone-500/5 transition-colors"
            >
              Cost Estimator
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenDemoModal();
              }}
              className="py-3 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-center font-semibold text-white hover:shadow-[0_0_20px_rgba(210,20,58,0.2)] transition-all"
            >
              Book Free Demo
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
