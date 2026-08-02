import React, { useState } from 'react';
import { Search, Compass, PenTool, Code, CheckCircle, Rocket, ShieldAlert, Check, Terminal } from 'lucide-react';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      phase: '01',
      title: 'Discover & Align',
      icon: Compass,
      desc: 'We map your target objectives, analyze user friction points, and isolate technical constraints.',
      color: 'text-brand-primary',
      borderColor: 'border-brand-primary/45',
      glow: 'rgba(210, 20, 58, 0.15)',
      deliverables: ['Requirement Specs (PRD)', 'Friction Point Matrix', 'Constraint & Risk Logs'],
      tools: ['FigJam UI Map', 'Jira Software', 'Notion Space']
    },
    {
      phase: '02',
      title: 'Technology Research',
      icon: Search,
      desc: 'We study competitor technologies, evaluate models (open source vs APIs), and design core data architectures.',
      color: 'text-brand-secondary',
      borderColor: 'border-brand-secondary/45',
      glow: 'rgba(153, 27, 27, 0.15)',
      deliverables: ['Feasibility Report', 'Model Benchmark Specs', 'Database Schema Model'],
      tools: ['HuggingFace Hub', 'Python (SciPy)', 'dbdiagram.io Layout']
    },
    {
      phase: '03',
      title: 'Premium Prototyping',
      icon: PenTool,
      desc: 'We sketch high-fidelity Figma dashboards, draft Tailwind spacing guidelines, and define interactive states.',
      color: 'text-fuchsia-500',
      borderColor: 'border-fuchsia-500/40',
      glow: 'rgba(217, 70, 239, 0.15)',
      deliverables: ['High-Fi Figma Mockups', 'Interactive Prototypes', 'UI Design Token System'],
      tools: ['Figma Editor', 'Tailwind CSS v4', 'Framer Motion App']
    },
    {
      phase: '04',
      title: 'Full-Stack Engineering',
      icon: Code,
      desc: 'We write production-grade Go/Node APIs, mount database indexes, compile React structures, and train ML weights.',
      color: 'text-emerald-500',
      borderColor: 'border-emerald-500/40',
      glow: 'rgba(16, 185, 129, 0.15)',
      deliverables: ['Clean Git Repositories', 'REST/GraphQL Handlers', 'Docker Microservices'],
      tools: ['React & Node.js', 'Go / Python', 'Docker Containers']
    },
    {
      phase: '05',
      title: 'QA & Security Audit',
      icon: ShieldAlert,
      desc: 'We implement automated integration specs, audit security permissions, run model evaluations, and verify speed metrics.',
      color: 'text-orange-500',
      borderColor: 'border-orange-500/40',
      glow: 'rgba(249, 115, 22, 0.15)',
      deliverables: ['Automated Test Suites', 'OWASP Security Audits', 'Lighthouse Performance'],
      tools: ['Jest / Cypress', 'SonarQube Lint', 'OWASP ZAP Tool']
    },
    {
      phase: '06',
      title: 'Cloud Launch',
      icon: Rocket,
      desc: 'We configure AWS/GCP auto-scaling load balancers, launch secure SSL protocols, and release to production.',
      color: 'text-blue-500',
      borderColor: 'border-blue-500/40',
      glow: 'rgba(59, 130, 246, 0.15)',
      deliverables: ['CI/CD Actions Engine', 'Terraform Cloud Config', 'Production Monitoring'],
      tools: ['AWS / GCP Cloud', 'GitHub Actions', 'Terraform IaC']
    },
    {
      phase: '07',
      title: 'Monitor & Optimize',
      icon: CheckCircle,
      desc: 'We provide structured post-release iterations, monitor crash logs, and schedule database cleanups.',
      color: 'text-teal-500',
      borderColor: 'border-teal-500/40',
      glow: 'rgba(20, 184, 166, 0.15)',
      deliverables: ['Weekly Performance Logs', 'Incident Management Deck', 'SLA Maintenance Audits'],
      tools: ['Sentry Debugger', 'Grafana Analytics', 'Google Analytics']
    }
  ];

  const renderPlayground = (index) => {
    switch (index) {
      case 0:
        return (
          <div className="bg-stone-900 rounded-2xl p-6 font-mono text-[11px] text-stone-300 border border-stone-800 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-800">
                <span className="text-stone-500 uppercase tracking-widest text-[9px]">Discover_Specs.json</span>
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/30" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-brand-primary"><span className="text-stone-500">const</span> targetObjective = <span className="text-emerald-400">"Scale from MVP to 10k Active Users"</span>;</p>
                <p><span className="text-stone-500">const</span> latencyThreshold = <span className="text-purple-400">100</span>; <span className="text-stone-600">// ms</span></p>
                <p><span className="text-stone-500">const</span> userFrictionAreas = [</p>
                <p className="pl-4 text-emerald-400">"slow page checkout", "unresponsive mobile navigation"</p>
                <p>];</p>
              </div>
            </div>
            <div className="text-stone-500 text-[10px] mt-2 font-semibold flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-brand-primary" /> Objectives parsed successfully
            </div>
          </div>
        );
      case 1:
        return (
          <div className="bg-stone-900 rounded-2xl p-6 text-stone-300 border border-stone-800 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-800">
                <span className="text-stone-500 uppercase tracking-widest text-[9px] font-mono">Model_Benchmarks_v2</span>
                <span className="text-brand-primary font-mono text-[9px] font-bold">Speed vs Accuracy</span>
              </div>
              <div className="space-y-3.5">
                <div>
                  <div className="flex justify-between text-[10px] mb-1 font-mono">
                    <span>Llama 3.1 8B (Self-Hosted)</span>
                    <span className="text-emerald-400">92ms | High Acc</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary" style={{ width: '85%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] mb-1 font-mono">
                    <span>Claude 3.5 Sonnet (API)</span>
                    <span className="text-emerald-400">220ms | Ultra Acc</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary" style={{ width: '65%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[10px] mb-1 font-mono">
                    <span>GPT-4o Mini (API)</span>
                    <span className="text-yellow-400">110ms | Medium Acc</span>
                  </div>
                  <div className="h-1.5 w-full bg-stone-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary" style={{ width: '78%' }} />
                  </div>
                </div>
              </div>
            </div>
            <div className="text-stone-500 text-[10px] font-semibold flex items-center gap-1 font-mono">
              <Terminal className="w-3.5 h-3.5 text-brand-secondary" /> Recommend: Llama 8B for latency
            </div>
          </div>
        );
      case 2:
        return (
          <div className="bg-white rounded-2xl p-6 text-stone-700 border border-stone-200 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-stone-100 pb-2 mb-3">
                <span className="text-stone-400 uppercase tracking-widest text-[9px] font-mono">Design Tokens System</span>
                <span className="h-2 w-2 rounded-full bg-fuchsia-500 animate-pulse" />
              </div>
              <div className="grid grid-cols-3 gap-3 my-2">
                <div className="p-2.5 rounded-xl border border-stone-100 bg-stone-50 flex flex-col items-center">
                  <span className="text-[10px] text-stone-400">Primary</span>
                  <div className="w-6 h-6 rounded-lg bg-brand-primary mt-1.5 shadow-md shadow-brand-primary/20" />
                </div>
                <div className="p-2.5 rounded-xl border border-stone-100 bg-stone-50 flex flex-col items-center">
                  <span className="text-[10px] text-stone-400">Secondary</span>
                  <div className="w-6 h-6 rounded-lg bg-brand-secondary mt-1.5 shadow-md shadow-brand-secondary/20" />
                </div>
                <div className="p-2.5 rounded-xl border border-stone-100 bg-stone-50 flex flex-col items-center">
                  <span className="text-[10px] text-stone-400">Accent</span>
                  <div className="w-6 h-6 rounded-lg bg-fuchsia-500 mt-1.5 shadow-md shadow-fuchsia-500/20" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] text-stone-400 font-mono">
              <span>gap-5 (20px)</span>
              <span>rounded-3xl (24px)</span>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="bg-stone-900 rounded-2xl p-6 font-mono text-[10px] text-stone-300 border border-stone-800 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-stone-800">
                <span className="text-stone-500 uppercase tracking-widest text-[9px]">server.go</span>
                <span className="text-emerald-400 text-[9px]">main.go</span>
              </div>
              <div className="space-y-1">
                <p><span className="text-purple-400">package</span> main</p>
                <p><span className="text-purple-400">import</span> <span className="text-emerald-400">"github.com/gin-gonic/gin"</span></p>
                <p><span className="text-purple-400">func</span> <span className="text-blue-400">main</span>() {"{"}</p>
                <p className="pl-4">r := gin.<span className="text-blue-400">Default</span>()</p>
                <p className="pl-4">r.<span className="text-blue-400">GET</span>(<span className="text-emerald-400">"/api/predict"</span>, PredictHandler)</p>
                <p className="pl-4">r.<span className="text-blue-400">Run</span>(<span className="text-emerald-400">":8080"</span>)</p>
                <p>{"}"}</p>
              </div>
            </div>
            <div className="text-stone-500 text-[10px] mt-2 font-semibold flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Compiled server successfully
            </div>
          </div>
        );
      case 4:
        return (
          <div className="bg-stone-900 rounded-2xl p-6 font-mono text-[10px] text-stone-300 border border-stone-800 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-800">
                <span className="text-stone-500 uppercase tracking-widest text-[9px]">Test Suite Results</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px]">ACTIVE</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>PASS  src/tests/auth.test.js (4.2s)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>PASS  src/tests/models.test.js (7.9s)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>PASS  src/tests/db_index.test.js (1.1s)</span>
                </div>
              </div>
            </div>
            <div className="border-t border-stone-800 pt-2 flex justify-between text-[9px] text-stone-500">
              <span>Tests: <span className="text-emerald-400 font-bold">14 passed</span>, 14 total</span>
              <span>Time: 13.82s</span>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="bg-stone-900 rounded-2xl p-6 font-mono text-[10px] text-stone-300 border border-stone-800 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-800">
                <span className="text-stone-500 uppercase tracking-widest text-[9px]">Deploy Pipeline</span>
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[9px]">PRODUCTION</span>
              </div>
              <div className="space-y-1.5 text-stone-400">
                <p><span className="text-stone-600">[12:44:01]</span> Running webpack build...</p>
                <p><span className="text-stone-600">[12:44:08]</span> <span className="text-emerald-400">Build compiled successfully.</span></p>
                <p><span className="text-stone-600">[12:44:09]</span> Syncing database migrations...</p>
                <p><span className="text-stone-600">[12:44:11]</span> <span className="text-blue-400">Deploying cloud-native CDN containers...</span></p>
              </div>
            </div>
            <div className="text-[9px] text-emerald-400 border-t border-stone-800 pt-2 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Active: https://apexailabs.com</span>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="bg-stone-900 rounded-2xl p-6 text-stone-300 border border-stone-800 shadow-2xl w-full h-full min-h-[240px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 pb-2 border-b border-stone-800">
                <span className="text-stone-500 uppercase tracking-widest text-[9px] font-mono">Server Metrics</span>
                <span className="flex items-center gap-1 text-[9px] text-teal-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                  Live Status
                </span>
              </div>
              <div className="flex gap-4 items-end justify-center h-20 my-1">
                <div className="flex flex-col items-center flex-1">
                  <div className="w-full bg-stone-800 h-16 rounded-lg overflow-hidden flex items-end">
                    <div className="w-full bg-gradient-to-t from-teal-500 to-teal-400 animate-pulse" style={{ height: '34%' }} />
                  </div>
                  <span className="text-[8px] text-stone-500 mt-1 font-mono">CPU 34%</span>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <div className="w-full bg-stone-800 h-16 rounded-lg overflow-hidden flex items-end">
                    <div className="w-full bg-gradient-to-t from-teal-500 to-teal-400 animate-pulse" style={{ height: '58%' }} />
                  </div>
                  <span className="text-[8px] text-stone-500 mt-1 font-mono">MEM 58%</span>
                </div>
                <div className="flex flex-col items-center flex-1">
                  <div className="w-full bg-stone-800 h-16 rounded-lg overflow-hidden flex items-end">
                    <div className="w-full bg-gradient-to-t from-teal-500 to-teal-400 animate-pulse" style={{ height: '12%' }} />
                  </div>
                  <span className="text-[8px] text-stone-500 mt-1 font-mono">NET 12%</span>
                </div>
              </div>
            </div>
            <div className="text-[9px] text-stone-500 font-mono text-center border-t border-stone-800 pt-2">
              Health Check: All services operational
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="process" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      {/* Subtle lighting overlay */}
      <div className="absolute top-[30%] left-[-10%] w-[350px] h-[350px] rounded-full bg-brand-primary/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            How We Build
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Our Architectural Lifecycle
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Mobile Horizontal Step Selector */}
        <div className="flex md:hidden overflow-x-auto gap-3 pb-6 mb-2 no-scrollbar scroll-smooth snap-x">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`snap-center flex items-center gap-2.5 px-5 py-3.5 rounded-full border whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? `bg-brand-primary/10 border-brand-primary/60 text-stone-900 shadow-md`
                    : 'bg-white border-stone-200 text-stone-500 hover:border-stone-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? step.color : 'text-stone-400'}`} />
                <span className="text-xs font-bold">Phase {step.phase}: {step.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column: Interactive Selector List (Desktop) */}
          <div className="hidden md:flex md:col-span-5 flex-col gap-4 relative pl-8 border-l border-stone-200/50">
            {/* Smooth animated active progress track */}
            <div 
              className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-brand-primary via-fuchsia-500 to-teal-400 transition-all duration-500" 
              style={{ 
                height: `${((activeStep + 1) / steps.length) * 100}%`,
                maxHeight: '100%' 
              }}
            />

            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full p-5 rounded-2xl border text-left transition-all duration-300 flex items-center gap-4 cursor-pointer relative group ${
                    isActive
                      ? `bg-brand-primary/5 ${step.borderColor} text-stone-900 shadow-lg shadow-stone-200/40`
                      : 'bg-white/60 border-stone-200/70 text-stone-500 hover:border-stone-300 hover:bg-stone-50'
                  }`}
                >
                  {/* Timeline indicator node overlay */}
                  <div
                    className={`absolute -left-[41px] top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FAF8F5] border flex items-center justify-center transition-all ${
                      isActive ? 'border-brand-primary scale-110 shadow-md' : 'border-stone-200 group-hover:border-stone-300'
                    }`}
                    style={isActive ? { boxShadow: `0 0 10px ${step.glow}` } : {}}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full transition-colors ${isActive ? 'bg-brand-primary' : 'bg-stone-300 group-hover:bg-stone-500'}`} />
                  </div>

                  <div className={`p-2.5 rounded-xl bg-stone-50 border border-stone-200/50 ${isActive ? step.color : 'text-stone-400 group-hover:text-stone-600'}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1">
                    <span className="text-[10px] font-bold text-stone-400 tracking-wider block uppercase mb-0.5">Phase {step.phase}</span>
                    <span className={`text-sm font-bold block ${isActive ? 'text-stone-900' : 'text-stone-700'}`}>
                      {step.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Showcase & Visual Simulator Dashboard */}
          <div className="col-span-1 md:col-span-7 flex">
            <div className="glass-panel w-full rounded-3xl border border-stone-200 shadow-2xl relative overflow-hidden p-6 sm:p-8 flex flex-col justify-between animate-fade-in bg-white" key={activeStep}>
              {/* Colored top feature bar */}
              <div 
                className="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-500" 
                style={{ 
                  background: activeStep === 0 ? 'var(--color-brand-primary)' :
                              activeStep === 1 ? 'var(--color-brand-secondary)' :
                              activeStep === 2 ? '#D946EF' : // Fuchsia
                              activeStep === 3 ? '#10B981' : // Emerald
                              activeStep === 4 ? '#F97316' : // Orange
                              activeStep === 5 ? '#3B82F6' : // Blue
                              '#14B8A6' // Teal
                }} 
              />
              
              <div>
                {/* Showcase Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-2xl bg-stone-50 border border-stone-200/60`}>
                    {React.createElement(steps[activeStep].icon, { className: `w-6 h-6 ${steps[activeStep].color}` })}
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Active Pipeline Stage</span>
                    <h3 className="font-heading text-xl font-bold text-stone-900">
                      {steps[activeStep].title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                  {steps[activeStep].desc}
                </p>

                {/* Sub-grid of detailed info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-stone-200/50 pt-6 mb-6">
                  {/* Deliverables Checklist */}
                  <div>
                    <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3">Key Deliverables</h4>
                    <ul className="space-y-2.5">
                      {steps[activeStep].deliverables.map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-xs text-stone-700">
                          <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools Badge List */}
                  <div>
                    <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3">Stack / Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {steps[activeStep].tools.map((tool, index) => (
                        <span 
                          key={index}
                          className="px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200/60 text-[10px] font-semibold text-stone-600"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Visual Simulator Box */}
              <div className="mt-4 pt-4 border-t border-stone-200/50">
                <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-3 font-mono">Live Simulation</h4>
                {renderPlayground(activeStep)}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Process;
