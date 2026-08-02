import React, { useState } from 'react';
import { Heart, Home, GraduationCap, ShoppingBag, Landmark, Factory, X, Check, Activity, TrendingUp } from 'lucide-react';

const Showcase = () => {
  const [selectedSolution, setSelectedSolution] = useState(null);

  const solutions = [
    {
      id: 'healthcare',
      title: 'Healthcare AI',
      icon: Heart,
      color: 'text-rose-400',
      glow: 'rgba(244, 63, 94, 0.15)',
      desc: 'Predictive diagnostic models and automation suites optimized for clinical environments.',
      details: {
        tagline: 'Precision AI in Diagnostics & Care Operations',
        challenge: 'Healthcare providers deal with massive volumes of imaging data, leading to diagnostic delays and clinical fatigue.',
        solution: 'Developed custom convolutional networks (CNNs) that parse radiographic scans and flag anomalies with 98.4% accuracy, coupled with patient triaging assistants.',
        metrics: [
          { label: 'Diagnostic Speedup', value: '4.8x Faster' },
          { label: 'Model Sensitivity', value: '98.4%' },
          { label: 'Operation Cost Saved', value: '35%' },
        ],
        features: ['Automated MRI/CT segmentation', 'Patient wait-time predictive triaging', 'Secure HIPAA-compliant vector ingestion']
      }
    },
    {
      id: 'realestate',
      title: 'Real Estate AI',
      icon: Home,
      color: 'text-amber-400',
      glow: 'rgba(251, 191, 36, 0.15)',
      desc: 'Intelligent pricing algorithms and virtual AI viewing assistants for properties.',
      details: {
        tagline: 'Automated Valuations & Conversational Leasing Agents',
        challenge: 'Real estate brokers spend hours generating appraisals and answering baseline tenant inquiries, causing high lead drop-off rates.',
        solution: 'Built a neural network prediction model linked to local registration records and implemented automated WhatsApp agents that schedule site visits.',
        metrics: [
          { label: 'Lead Response Time', value: 'Instant' },
          { label: 'Booking Conversions', value: '+42%' },
          { label: 'Pricing Accuracy', value: '96.8%' },
        ],
        features: ['Multi-variable property valuation models', 'Autonomous calendar booking agents', 'Interactive spatial analytics widgets']
      }
    },
    {
      id: 'education',
      title: 'Education AI',
      icon: GraduationCap,
      color: 'text-cyan-400',
      glow: 'rgba(34, 211, 238, 0.15)',
      desc: 'Personalized adaptive learning pathways and automated student evaluation tools.',
      details: {
        tagline: 'Adaptive Curriculum Tuning & Automated Grading',
        challenge: 'Traditional one-size-fits-all lesson plans fail to address individual learning difficulties in large classrooms.',
        solution: 'Deployed reinforcement learning agents that customize syllabus pacing for students dynamically, alongside automated essay grader helpers.',
        metrics: [
          { label: 'Student Score Uplift', value: '18% Avg' },
          { label: 'Grading Time Saved', value: '75%' },
          { label: 'Student Retention', value: '+30%' },
        ],
        features: ['Adaptive content recommendation agents', 'Grammatical & semantic essay evaluation', 'Real-time learning telemetry charts']
      }
    },
    {
      id: 'retail',
      title: 'Retail AI',
      icon: ShoppingBag,
      color: 'text-emerald-400',
      glow: 'rgba(52, 211, 153, 0.15)',
      desc: 'Hyper-personalized recommendation systems and supply chain predictive models.',
      details: {
        tagline: 'Predictive Stock Replenishment & Dynamic Personalization',
        challenge: 'E-commerce operations suffer from high shopping cart abandonment and overstocking due to weak demand forecasts.',
        solution: 'Created custom transformer-based user-action recommendation APIs and predictive models forecasting supplier shipment delays.',
        metrics: [
          { label: 'Average Order Value', value: '+22%' },
          { label: 'Inventory Cost Reduced', value: '18%' },
          { label: 'Checkout Conversions', value: '+14%' },
        ],
        features: ['Sequence-based next-item recommendation engine', 'Multi-source demand forecasting networks', 'Automated churn warnings']
      }
    },
    {
      id: 'finance',
      title: 'Finance AI',
      icon: Landmark,
      color: 'text-indigo-400',
      glow: 'rgba(129, 140, 248, 0.15)',
      desc: 'Real-time algorithmic fraud detection and quantitative forecasting tools.',
      details: {
        tagline: 'Transaction Fraud Prevention & Robo-Advisory Engines',
        challenge: 'Financial platforms lose billions to increasingly sophisticated cyber theft and chargeback fraud.',
        solution: 'Deployed deep anomaly detection autoencoders scanning transaction signals in under 12 milliseconds to identify security compromises.',
        metrics: [
          { label: 'Fraud Detection Rate', value: '99.1%' },
          { label: 'False Positives Reduced', value: '60%' },
          { label: 'Inference Latency', value: '<12ms' },
        ],
        features: ['Real-time autoencoder anomaly detection', 'Automated credit underwriting pipelines', 'Sentiment-based market analysis dashboards']
      }
    },
    {
      id: 'manufacturing',
      title: 'Manufacturing AI',
      icon: Factory,
      color: 'text-orange-400',
      glow: 'rgba(251, 146, 60, 0.15)',
      desc: 'Computer vision quality inspections and preventative equipment maintenance alerts.',
      details: {
        tagline: 'Zero-Defect Vision Inspection & Predictive Downtime Alerts',
        challenge: 'Manual quality control is slow and prone to oversight, while unexpected assembly line breakdown causes massive losses.',
        solution: 'Implemented edge-computing cameras running real-time defect segmentation models and vibration telemetry monitors.',
        metrics: [
          { label: 'Defect Capture Accuracy', value: '99.7%' },
          { label: 'Factory Downtime Saved', value: '28%' },
          { label: 'Inspection Throughput', value: '3.5x' },
        ],
        features: ['High-speed vision defect categorization', 'Vibration anomaly forecasting telemetry', 'Automated plant notification logs']
      }
    }
  ];

  return (
    <section id="solutions" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      {/* Background Blobs */}
      <div className="absolute top-[30%] left-[-15%] w-[400px] h-[400px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            AI Solutions Showcase
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Industry-Specific AI Integrations
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((sol) => {
            const Icon = sol.icon;
            return (
              <div
                key={sol.id}
                onClick={() => setSelectedSolution(sol)}
                className="glass-panel p-8 rounded-3xl transition-all duration-300 group cursor-pointer flex flex-col justify-between hover:-translate-y-1"
                style={{
                  boxShadow: `0 10px 30px rgba(0, 0, 0, 0.02), inset 0 1px 0 rgba(255, 255, 255, 0.8)`,
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20 group-hover:scale-105 transition-transform">
                      <Icon className={`w-6 h-6 ${sol.color}`} />
                    </div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">
                      Enterprise Suite
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-gray-100 mb-3 group-hover:text-brand-secondary transition-colors">
                    {sol.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {sol.desc}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-brand-secondary group-hover:text-brand-primary transition-colors">
                  <span>Explore Case Study</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Solutions Detail Modal */}
      {selectedSolution && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#FAF8F5]/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border border-stone-200 overflow-hidden relative shadow-2xl animate-scale-up">
            
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: selectedSolution.color.replace('text-', '') }}
            />

            <button
              onClick={() => setSelectedSolution(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20">
                  <selectedSolution.icon className={`w-7 h-7 ${selectedSolution.color}`} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-gray-100"> {selectedSolution.title} Case</h3>
                  <p className="text-xs text-gray-400 font-semibold mt-0.5 uppercase tracking-wider">
                    {selectedSolution.details.tagline}
                  </p>
                </div>
              </div>

              {/* Challenge & Solution */}
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5" /> THE CHALLENGE
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {selectedSolution.details.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" /> THE AI SOLUTION
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {selectedSolution.details.solution}
                  </p>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6 pt-5 border-t border-stone-200/50">
                {selectedSolution.details.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-stone-500/5 border border-stone-200/20 text-center">
                    <div className="text-base sm:text-lg font-bold text-gray-100 font-heading">{m.value}</div>
                    <div className="text-[9px] text-gray-500 mt-1 uppercase tracking-wider font-semibold">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Bullet Features */}
              <div className="mb-8">
                <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-3">Architectural Components</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedSolution.details.features.map((feat, index) => (
                    <div key={index} className="flex items-center gap-2 text-xs text-gray-400">
                      <Check className="w-3.5 h-3.5 text-brand-secondary shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-stone-200/50 flex items-center justify-between">
                <span className="text-[10px] text-gray-500 tracking-wider">SECURE ENTERPRISE LICENSE REQUIRED</span>
                <button
                  onClick={() => {
                    setSelectedSolution(null);
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] text-xs font-bold text-white transition-all"
                >
                  Schedule Demo Architecture
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Showcase;
