import React, { useState } from 'react';
import { HelpCircle, ChevronRight, RotateCcw, GraduationCap, Calendar, Compass, ArrowRight, UserCheck, ShieldCheck } from 'lucide-react';

const CourseQuiz = ({ onEnroll }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    bg: '',
    goal: '',
    time: ''
  });
  const [roadmap, setRoadmap] = useState(null);

  const quizSteps = [
    {
      title: 'Define Your Background',
      field: 'bg',
      options: [
        { value: 'student', label: 'College Student / Beginner', desc: 'No prior coding or core systems experience' },
        { value: 'grad', label: 'CS Graduate / Engineer', desc: 'Knows basics, looking for specialization' },
        { value: 'pro', label: 'Working Professional', desc: 'Wants to switch to AI/ML or full-stack role' }
      ]
    },
    {
      title: 'What is Your Core Goal?',
      field: 'goal',
      options: [
        { value: 'job', label: 'Get Placed in an IT Job', desc: 'Focus on highly requested web/app roles' },
        { value: 'ai', label: 'Master Artificial Intelligence', desc: 'Focus on neural networks, GenAI, and ML models' },
        { value: 'dsa', label: 'Master Systems & DSA Coding', desc: 'Targeting FAANG or product companies' }
      ]
    },
    {
      title: 'Weekly Time Commitment',
      field: 'time',
      options: [
        { value: 'part', label: '5-10 Hours / Week', desc: 'Part-time self paced study' },
        { value: 'semi', label: '15-20 Hours / Week', desc: 'Moderate, combining college/office' },
        { value: 'full', label: '35+ Hours / Week', desc: 'Full-time intense bootcamp mode' }
      ]
    }
  ];

  const handleSelectOption = (field, val) => {
    setAnswers({ ...answers, [field]: val });
    if (step < quizSteps.length - 1) {
      setStep(step + 1);
    } else {
      generateRoadmap(val);
    }
  };

  const generateRoadmap = (lastVal) => {
    const finalAnswers = { ...answers, time: lastVal };
    let courseName = '';
    let stages = [];
    
    if (finalAnswers.goal === 'ai') {
      courseName = 'Artificial Intelligence & Generative AI';
      stages = [
        { phase: 'Month 1-2', topic: 'Python Programming, Pandas, NumPy & Linear Algebra', detail: 'Build core math and vector mechanics.' },
        { phase: 'Month 3-4', topic: 'Machine Learning Pipelines & Deep Learning Models', detail: 'Deploy regression models on live datasets.' },
        { phase: 'Month 5', topic: 'Generative AI, Large Language Models (LLMs) & RAG', detail: 'Build and fine-tune agents using LangChain.' },
        { phase: 'Month 6', topic: 'Live Deployment, Cloud Integrations & Job Interviews', detail: 'Host models on AWS/HuggingFace and clear placements.' }
      ];
    } else if (finalAnswers.goal === 'job') {
      courseName = 'Full Stack MERN Developer Path';
      stages = [
        { phase: 'Month 1-2', topic: 'Advanced HTML5, CSS3, & Tailwind UI Styling', desc: 'Build stunning responsive landing pages.' },
        { phase: 'Month 3-4', topic: 'React.js State Architecture & Frontend Design', desc: 'Connect components using Redux/Context APIs.' },
        { phase: 'Month 5', topic: 'Node.js, Express.js Backend & MongoDB Storage', desc: 'Create REST/GraphQL APIs with session auth.' },
        { phase: 'Month 6', topic: 'Production Clones, Cloud Deployment & Placements', desc: 'Host on AWS/Vercel and prepare for mock runs.' }
      ];
    } else {
      courseName = 'Systems Specialist & DSA Masterclass';
      stages = [
        { phase: 'Month 1-2', topic: 'Advanced C++ Algorithms & Low-level OOP', desc: 'Learn pointers, references, and memory layout.' },
        { phase: 'Month 3-4', topic: 'Data Structures (Trees, Graphs, Hashmaps)', desc: 'Solve 150+ LeetCode problems.' },
        { phase: 'Month 5', topic: 'Dynamic Programming & System Design Basics', desc: 'Master competitive coding matrices.' },
        { phase: 'Month 6', topic: 'Mock Technical Interviews & Resume Optimization', desc: 'Engage with industry experts for review.' }
      ];
    }

    setRoadmap({ courseName, stages });
    setStep(quizSteps.length);
  };

  const handleRestart = () => {
    setAnswers({ bg: '', goal: '', time: '' });
    setStep(0);
    setRoadmap(null);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Custom Career Path
          </h2>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            Interactive Course Finder & Roadmap
          </h3>
          <p className="text-xs text-gray-500">
            Answer 3 quick questions. Our AI matching model will generate a personalized 6-month career roadmap tailored for your engineering target.
          </p>
        </div>

        {/* Quiz glass panel */}
        <div className="glass-panel p-8 sm:p-10 rounded-3xl shadow-2xl relative bg-white/50 backdrop-blur-md border border-stone-200">
          
          {/* Progress bar */}
          {step < quizSteps.length && (
            <div className="w-full bg-stone-500/5 border border-stone-200/20 h-1.5 rounded-full overflow-hidden mb-8">
              <div
                className="bg-gradient-to-r from-brand-primary to-brand-secondary h-full transition-all duration-500"
                style={{ width: `${(step / quizSteps.length) * 100}%` }}
              />
            </div>
          )}

          {step < quizSteps.length ? (
            <div>
              {/* Question view */}
              <div className="flex items-center gap-2 mb-6">
                <HelpCircle className="w-5 h-5 text-brand-secondary" />
                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  Step {step + 1} of {quizSteps.length}
                </span>
              </div>

              <h4 className="font-heading text-xl sm:text-2xl font-bold text-gray-800 mb-8">
                {quizSteps[step].title}
              </h4>

              <div className="space-y-4">
                {quizSteps[step].options.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => handleSelectOption(quizSteps[step].field, opt.value)}
                    className="w-full p-5 rounded-2xl bg-stone-500/5 border border-stone-200/20 hover:border-brand-secondary hover:bg-stone-500/10 transition-all text-left flex items-start justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-bold text-gray-800 group-hover:text-brand-secondary transition-colors">
                        {opt.label}
                      </div>
                      <div className="text-xs text-gray-500 mt-1 leading-relaxed">
                        {opt.desc}
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 group-hover:text-brand-secondary transition-all self-center" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            roadmap && (
              <div className="animate-fade-in">
                {/* Result View */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-stone-200/50">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-brand-secondary uppercase block mb-1">
                      RECOMMENDED SPECIALIZATION
                    </span>
                    <h4 className="font-heading text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
                      <GraduationCap className="w-6 h-6 text-brand-primary" /> {roadmap.courseName}
                    </h4>
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={handleRestart}
                      className="px-4 py-2 rounded-xl bg-stone-500/5 border border-stone-200/20 text-xs text-gray-500 hover:text-brand-primary transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Retake
                    </button>
                    
                    <button
                      onClick={() => onEnroll(roadmap.courseName)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary font-bold text-xs text-white shadow-lg hover:shadow-[0_0_15px_rgba(108,99,255,0.3)] transition-all cursor-pointer"
                    >
                      Enroll in Path
                    </button>
                  </div>
                </div>

                {/* Timeline visual */}
                <h5 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">Personalized 6-Month Roadmap</h5>
                
                <div className="relative pl-6 border-l-2 border-brand-primary/20 space-y-8 ml-3 py-2">
                  {roadmap.stages.map((stage, idx) => (
                    <div key={idx} className="relative group">
                      
                      {/* Timeline dot */}
                      <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#FAF8F5] border-2 border-brand-secondary flex items-center justify-center group-hover:scale-125 transition-transform">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-secondary" />
                      </div>

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-brand-secondary mb-1">
                          {stage.phase}
                        </div>
                        <h6 className="text-sm font-bold text-gray-800 group-hover:text-brand-secondary transition-colors">
                          {stage.topic}
                        </h6>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed max-w-xl">
                          {stage.desc || stage.detail}
                        </p>
                      </div>

                    </div>
                  ))}
                </div>

                {/* Footnote */}
                <div className="mt-10 p-4 rounded-2xl bg-brand-primary/5 border border-brand-primary/10 flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-brand-secondary shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-500 leading-relaxed">
                    This roadmap includes <span className="text-gray-800 font-semibold">1-on-1 mentor guidance</span>, peer coding sprints, and integration with the Apex AI Labs developer internship track. You will graduate with a live production portfolio.
                  </p>
                </div>

              </div>
            )
          )}

        </div>

      </div>
    </section>
  );
};

export default CourseQuiz;
