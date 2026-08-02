import React, { useState } from 'react';
import { Award, Clock, Code, Shield, Layers, Server, Globe, Cpu, BookOpen, ExternalLink } from 'lucide-react';

const Courses = ({ onEnroll }) => {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'ai', label: 'AI & Data Science' },
    { id: 'dev', label: 'Development' },
    { id: 'core', label: 'Core Languages' },
    { id: 'sec', label: 'Security & Cloud' },
  ];

  const courses = [
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      cat: 'ai',
      duration: '6 Months',
      level: 'Advanced',
      projects: '10+ Live Projects',
      placement: '100% Support',
      cert: 'Govt. Approved & ISO',
      desc: 'Master artificial intelligence algorithms, neural architectures, NLP, and model optimization pipelines.',
      icon: Cpu,
      color: 'text-brand-secondary',
      tag: 'FLAGSHIP'
    },
    {
      id: 'genai',
      title: 'Generative AI',
      cat: 'ai',
      duration: '3 Months',
      level: 'Advanced',
      projects: '5+ LLM Agent Projects',
      placement: 'Direct Placement',
      cert: 'Industry Certified',
      desc: 'Learn transformer architecture, prompt tuning, vector indexes, autonomous agents, and RAG systems.',
      icon: BookOpen,
      color: 'text-purple-400',
      tag: 'TRENDING'
    },
    {
      id: 'ml',
      title: 'Machine Learning',
      cat: 'ai',
      duration: '4 Months',
      level: 'Intermediate-Advanced',
      projects: '8+ Model Deployments',
      placement: 'Yes',
      cert: 'ISO Certified',
      desc: 'Explore regression, classification, clustering, training weights, scikit-learn, and tensorflow pipelines.',
      icon: Layers,
      color: 'text-[#E040FB]',
      tag: 'CORE'
    },
    {
      id: 'mern',
      title: 'MERN Stack Development',
      cat: 'dev',
      duration: '6 Months',
      level: 'Beginner-Advanced',
      projects: '12+ Full Stack Portfolios',
      placement: '100% Support',
      cert: 'ISO Certified',
      desc: 'Master full-stack engineering with MongoDB, Express.js, React.js, and Node.js. Build production dashboards.',
      icon: Globe,
      color: 'text-emerald-400',
      tag: 'BEST SELLER'
    },
    {
      id: 'react-native',
      title: 'React Native (Mobile App)',
      cat: 'dev',
      duration: '3 Months',
      level: 'Intermediate',
      projects: '4+ Production Apps',
      placement: 'Yes',
      cert: 'ISO Certified',
      desc: 'Build cross-platform mobile systems for Android & iOS with Expo, React navigation, and hardware APIs.',
      icon: Code,
      color: 'text-orange-400',
      tag: 'NATIVE'
    },
    {
      id: 'python',
      title: 'Python for AI & Analytics',
      cat: 'core',
      duration: '3 Months',
      level: 'Beginner-Intermediate',
      projects: '15+ Mini Projects',
      placement: 'Placement Guidance',
      cert: 'ISO Certified',
      desc: 'Learn core Python algorithms, pandas data analysis, numpy calculations, and basic machine learning.',
      icon: Code,
      color: 'text-blue-400',
      tag: 'FOUNDATION'
    },
    {
      id: 'java',
      title: 'Java & Spring Boot',
      cat: 'core',
      duration: '4 Months',
      level: 'Beginner-Advanced',
      projects: '6+ Enterprise Projects',
      placement: 'Yes',
      cert: 'ISO Certified',
      desc: 'Master object-oriented programming, data structures, multithreading, and enterprise Spring APIs.',
      icon: Server,
      color: 'text-red-400',
      tag: 'ENTERPRISE'
    },
    {
      id: 'cpp',
      title: 'C++ Systems Programming',
      cat: 'core',
      duration: '3 Months',
      level: 'Beginner-Intermediate',
      projects: '20+ DSA Problems',
      placement: 'Academic Guidance',
      cert: 'ISO Certified',
      desc: 'Understand low-level systems architectures, pointers, templates, STL containers, and complex DSA matrices.',
      icon: Code,
      color: 'text-yellow-400',
      tag: 'DSA FOCUS'
    },
    {
      id: 'cyber',
      title: 'Cyber Security',
      cat: 'sec',
      duration: '6 Months',
      level: 'Intermediate-Advanced',
      projects: 'Vulnerability Labs',
      placement: 'Yes',
      cert: 'Industry Certified',
      desc: 'Study network defense, penetration testing, threat hunting, JWT vulnerability, and systems audit.',
      icon: Shield,
      color: 'text-[#FF5E62]',
      tag: 'HIGH DEMAND'
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps (AWS)',
      cat: 'sec',
      duration: '4 Months',
      level: 'Intermediate',
      projects: 'CI/CD Pipelines',
      placement: 'Yes',
      cert: 'AWS Associate Ready',
      desc: 'Deploy containerized web applications on AWS, Docker, Kubernetes, Terraform IaC, and GitHub actions.',
      icon: Server,
      color: 'text-blue-300',
      tag: 'INFRA'
    }
  ];

  const filteredCourses = filter === 'all' ? courses : courses.filter((c) => c.cat === filter);

  return (
    <section id="courses" className="py-24 relative overflow-hidden">
      {/* Glow asset */}
      <div className="absolute bottom-[10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Training Academy
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Elite IT & AI Training Programs
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto mb-8" />
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            Practical, industry-aligned training programs led by real development architects in Mohali. Complete with live project workflows and direct placement assurance.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                filter === cat.id
                  ? 'bg-brand-primary border-brand-primary text-white shadow-[0_0_15px_rgba(108,99,255,0.4)]'
                  : 'bg-stone-500/5 border border-stone-200/50 text-gray-400 hover:border-stone-300 hover:text-brand-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.id}
                className="glass-panel p-6 rounded-3xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 shadow-lg"
              >
                <div>
                  {/* Tag and icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[9px] font-bold tracking-wider px-2 py-0.5 rounded bg-brand-primary/10 text-brand-secondary border border-brand-secondary/20">
                      {c.tag}
                    </span>
                    <div className="p-2.5 rounded-xl bg-stone-500/5 border border-stone-200/20">
                      <Icon className={`w-5 h-5 ${c.color}`} />
                    </div>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-gray-100 mb-2">{c.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6 h-[50px] line-clamp-3">
                    {c.desc}
                  </p>

                  {/* Syllabus / Features list */}
                  <div className="space-y-2 border-t border-stone-200/50 pt-4 mb-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Duration</span>
                      <span className="text-gray-100 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-brand-secondary" /> {c.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Syllabus Level</span>
                      <span className="text-gray-100 font-medium">{c.level}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Curriculum Scope</span>
                      <span className="text-gray-100 font-medium">{c.projects}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Certification</span>
                      <span className="text-gray-100 font-medium flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-brand-primary" /> Approved
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onEnroll(c.title)}
                  className="w-full py-2.5 rounded-xl border border-stone-200 hover:border-brand-secondary hover:bg-brand-secondary/5 font-bold text-xs text-gray-100 hover:text-brand-secondary transition-all flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Enroll / Check Curriculum
                  <ExternalLink className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Courses;
