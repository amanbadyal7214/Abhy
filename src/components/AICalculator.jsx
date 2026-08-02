import React, { useState, useEffect } from 'react';
import { Layers, Calendar, DollarSign, Cpu, Settings, Sparkles, Check, Database, Zap } from 'lucide-react';

const AICalculator = ({ isOpen, onClose }) => {
  const [projectType, setProjectType] = useState('ai-dev');
  const [projectSize, setProjectSize] = useState('mid');
  const [integrations, setIntegrations] = useState({
    db: true,
    analytics: false,
    agents: false,
    design: false,
  });

  const [estimate, setEstimate] = useState({ costMin: 0, costMax: 0, weeksMin: 0, weeksMax: 0 });

  const projectRates = {
    'ai-dev': { baseCost: 8000, baseWeeks: 6 },
    'software': { baseCost: 6500, baseWeeks: 8 },
    'mern': { baseCost: 4000, baseWeeks: 4 },
    'mobile': { baseCost: 5500, baseWeeks: 6 },
    'uiux': { baseCost: 2500, baseWeeks: 3 },
    'cloud': { baseCost: 3500, baseWeeks: 3 },
  };

  const sizeMultipliers = {
    small: { cost: 0.7, weeks: 0.7 },
    mid: { cost: 1.0, weeks: 1.0 },
    large: { cost: 1.8, weeks: 1.6 },
  };

  useEffect(() => {
    const base = projectRates[projectType] || { baseCost: 5000, baseWeeks: 6 };
    const mult = sizeMultipliers[projectSize] || { cost: 1.0, weeks: 1.0 };

    let calculatedCost = base.baseCost * mult.cost;
    let calculatedWeeks = base.baseWeeks * mult.weeks;

    // Add integrations
    if (integrations.db) {
      calculatedCost += 1200;
      calculatedWeeks += 1;
    }
    if (integrations.analytics) {
      calculatedCost += 2000;
      calculatedWeeks += 1.5;
    }
    if (integrations.agents) {
      calculatedCost += 3500;
      calculatedWeeks += 2;
    }
    if (integrations.design) {
      calculatedCost += 1500;
      calculatedWeeks += 1;
    }

    setEstimate({
      costMin: Math.round(calculatedCost * 0.95),
      costMax: Math.round(calculatedCost * 1.15),
      weeksMin: Math.round(calculatedWeeks * 0.9),
      weeksMax: Math.round(calculatedWeeks * 1.1),
    });
  }, [projectType, projectSize, integrations]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#FAF8F5]/85 backdrop-blur-md animate-fade-in">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-stone-200 overflow-hidden relative shadow-2xl animate-scale-up grid grid-cols-1 md:grid-cols-12">
        
        {/* Left Side: Parameters */}
        <div className="md:col-span-7 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-stone-200/50 max-h-[90vh] overflow-y-auto">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-5 h-5 text-brand-secondary" />
            <h3 className="font-heading text-xl font-bold text-gray-100">Project Estimator</h3>
          </div>

          {/* Project Type */}
          <div className="mb-6">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">Project Domain</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'ai-dev', label: 'AI Development' },
                { id: 'software', label: 'Custom Software' },
                { id: 'mern', label: 'Web (MERN Stack)' },
                { id: 'mobile', label: 'Mobile App' },
                { id: 'uiux', label: 'UI/UX Design' },
                { id: 'cloud', label: 'Cloud & DevOps' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setProjectType(t.id)}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer ${
                    projectType === t.id
                      ? 'bg-brand-primary/20 border-brand-primary text-gray-100 shadow-[0_0_15px_rgba(108,99,255,0.2)]'
                      : 'bg-stone-500/5 border-stone-200/20 text-gray-500 hover:border-stone-300 hover:text-brand-primary'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Project Scale */}
          <div className="mb-6">
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">Project Scale & Complexity</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'small', label: 'MVP / Basic', desc: 'Pre-seed validation' },
                { id: 'mid', label: 'Professional', desc: 'Standard business scale' },
                { id: 'large', label: 'Enterprise', desc: 'High load & custom specs' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setProjectSize(s.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between h-[80px] cursor-pointer ${
                    projectSize === s.id
                      ? 'bg-brand-secondary/20 border-brand-secondary text-gray-100 shadow-[0_0_15px_rgba(0,229,255,0.2)]'
                      : 'bg-stone-500/5 border-stone-200/20 text-gray-500 hover:border-stone-300 hover:text-brand-secondary'
                  }`}
                >
                  <span className="text-xs font-bold">{s.label}</span>
                  <span className="text-[9px] text-gray-500 mt-1 leading-tight">{s.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Integrations checklist */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">Custom Integrations</label>
            <div className="space-y-2">
              {[
                { id: 'db', label: 'Database Setup & Data Migration', icon: Database },
                { id: 'analytics', label: 'Predictive Data Analytics Engine', icon: Layers },
                { id: 'agents', label: 'Multi-Agent Autonomous Workflows', icon: Zap },
                { id: 'design', label: 'Custom Figma Design System', icon: Sparkles },
              ].map((int) => (
                <div
                  key={int.id}
                  onClick={() => setIntegrations({ ...integrations, [int.id]: !integrations[int.id] })}
                  className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-all ${
                    integrations[int.id]
                      ? 'bg-stone-500/10 border-stone-200/50 text-gray-100'
                      : 'bg-stone-500/5 border-stone-200/20 text-gray-500 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <int.icon className={`w-4 h-4 ${integrations[int.id] ? 'text-brand-secondary' : 'text-gray-500'}`} />
                    <span className="text-xs font-medium">{int.label}</span>
                  </div>
                  <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    integrations[int.id] ? 'bg-brand-secondary border-brand-secondary' : 'border-gray-500'
                  }`}>
                    {integrations[int.id] && <Check className="w-3 h-3 text-white stroke-[3]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Projections */}
        <div className="md:col-span-5 p-6 sm:p-8 bg-stone-500/[0.02] flex flex-col justify-between relative overflow-hidden">
          {/* Accent lighting */}
          <div className="absolute bottom-[-10%] right-[-10%] w-[180px] h-[180px] rounded-full bg-brand-primary/10 blur-[50px] pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary transition-colors cursor-pointer"
          >
            Close
          </button>

          <div className="mb-8">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">Estimate Projections</h4>

            {/* Price Estimate */}
            <div className="mb-6 p-4 rounded-2xl bg-stone-500/5 border border-stone-200/20">
              <div className="flex items-center gap-2 mb-2 text-xs text-gray-400 font-semibold">
                <DollarSign className="w-4 h-4 text-brand-secondary" />
                <span>ESTIMATED BUDGET</span>
              </div>
              <div className="text-2xl font-bold font-heading text-gray-100">
                ${estimate.costMin.toLocaleString()} - ${estimate.costMax.toLocaleString()}
              </div>
              <span className="text-[10px] text-gray-500 mt-1 block">Calculated based on standard agency rates.</span>
            </div>

            {/* Timeline Estimate */}
            <div className="p-4 rounded-2xl bg-stone-500/5 border border-stone-200/20">
              <div className="flex items-center gap-2 mb-2 text-xs text-gray-400 font-semibold">
                <Calendar className="w-4 h-4 text-brand-primary" />
                <span>TIMELINE TO LAUNCH</span>
              </div>
              <div className="text-2xl font-bold font-heading text-gray-100">
                {estimate.weeksMin} - {estimate.weeksMax} Weeks
              </div>
              <span className="text-[10px] text-gray-500 mt-1 block">Includes QA, staging, and handoff support.</span>
            </div>
          </div>

          {/* Action button */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                onClose();
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary font-bold text-sm text-white shadow-lg hover:shadow-[0_0_20px_rgba(210,20,58,0.2)] transition-all text-center cursor-pointer"
            >
              Request Exact Quote
            </button>
            <span className="text-[9px] text-gray-500 text-center block">Quotes are free. Our architects will contact you within 24 hours.</span>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AICalculator;
