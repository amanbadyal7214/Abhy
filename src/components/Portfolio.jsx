import React, { useState } from 'react';
import { ExternalLink, Layers, CheckCircle, BarChart3, Database, Globe, Play, X } from 'lucide-react';

const Portfolio = () => {
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 'pulse',
      title: 'Pulse AI Analytics Dashboard',
      category: 'Enterprise SaaS',
      desc: 'Real-time telemetry and user segmentation dashboard compiling millions of events daily.',
      metrics: '3.5x Conversion Uplift',
      img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
      techs: ['Next.js', 'PyTorch', 'MongoDB', 'Go'],
      details: {
        problem: 'Client had scattered user data with zero predictive insight into user conversion paths.',
        solution: 'Built an event-stream pipeline processing user telemetry, trained classifier models for churn prediction, and created a sleek dashboard with real-time graphs.',
        outcomes: ['3.5x Conversions', '14ms Telemetry Latency', 'Automated Churn Warnings']
      }
    },
    {
      id: 'neoleasing',
      title: 'NeoLeasing: AI Appraisal Platform',
      category: 'PropTech Suite',
      desc: 'Predictive valuation system linked with local government databases and automated site visitation schedulers.',
      metrics: '96.8% Valuation Accuracy',
      img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
      techs: ['React Native', 'Node.js', 'AWS EC2', 'TensorFlow'],
      details: {
        problem: 'Manually generating property valuation appraisals took brokers hours, leading to high lead drop-off.',
        solution: 'Configured ML regression models parsing local registration records, connected to a calendar scheduler running via automated WhatsApp flows.',
        outcomes: ['Appraisals in 3 seconds', '42% Booking Uplift', '96.8% Appraisal Accuracy']
      }
    },
    {
      id: 'ehr',
      title: 'EHR SmartScribe Clinical System',
      category: 'MedTech Suite',
      desc: 'Speech-to-text transcriber parsing complex clinical terminology with HIPAA-compliant security encryption.',
      metrics: '99.4% Transcript Sensitivity',
      img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80',
      techs: ['React.js', 'FastAPI', 'LangChain', 'Pinecone'],
      details: {
        problem: 'Physicians were spending hours typing diagnostics reports, causing severe burnout.',
        solution: 'Created a WebSockets transcriber pipeline, deploying Whisper models customized with clinical data dictionaries, compiling files to structured medical templates.',
        outcomes: ['2.5 hours saved daily per physician', '99.4% Clinical vocabulary sensitivity', 'Zero security compromisations']
      }
    },
    {
      id: 'nexus',
      title: 'Nexus Retail Demand Predictor',
      category: 'Logistics SaaS',
      desc: 'Autonomous supply chain predictor mapping consumer trends to automate logistics ordering processes.',
      metrics: '18% Inventory Cost Savings',
      img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      techs: ['Next.js', 'Go API', 'Python', 'Google Cloud'],
      details: {
        problem: 'Overstocking and supplier delay mapping was done manually, leading to capital lockups.',
        solution: 'Integrated multi-variable sequence prediction models analyzing supplier latency telemetry and weather parameters to automate ordering pipelines.',
        outcomes: ['18% Capital lockup savings', '95.2% Inventory replenishment accuracy', 'Automatic Slack alerts']
      }
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Live Portfolios
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Next-Gen Shipped Products
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className="glass-panel rounded-3xl hover:border-brand-secondary/20 transition-all duration-500 overflow-hidden cursor-pointer group shadow-xl"
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative h-[250px] overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                
                {/* Floating Metric Pill */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-brand-secondary/90 backdrop-blur-md text-[10px] font-bold text-white">
                  {proj.metrics}
                </div>
              </div>

              {/* Contents */}
              <div className="p-8">
                <span className="text-[10px] font-bold text-brand-secondary uppercase tracking-widest block mb-2">
                  {proj.category}
                </span>
                
                <h3 className="font-heading text-xl font-bold text-gray-100 mb-3 group-hover:text-brand-secondary transition-colors">
                  {proj.title}
                </h3>
                
                <p className="text-sm text-gray-400 leading-relaxed mb-6">
                  {proj.desc}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-stone-200/50">
                  {proj.techs.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-lg bg-stone-500/5 border border-stone-200/20 text-[10px] text-gray-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#FAF8F5]/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border border-stone-200 overflow-hidden relative shadow-2xl animate-scale-up">
            
            <div className="h-1.5 w-full bg-gradient-to-r from-brand-primary to-brand-secondary" />

            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              <span className="text-[9px] font-bold tracking-widest text-brand-secondary uppercase">
                {activeProject.category} Case Review
              </span>
              
              <h3 className="font-heading text-2xl font-bold text-gray-100 mt-1 mb-6">
                {activeProject.title}
              </h3>

              {/* Problems & Solutions */}
              <div className="space-y-4 mb-6">
                <div>
                  <h4 className="text-xs font-bold text-[#FF5E62] uppercase tracking-widest mb-1.5">
                    THE COMPLAINT
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {activeProject.details.problem}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1.5">
                    OUR IMPLEMENTATION
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {activeProject.details.solution}
                  </p>
                </div>
              </div>

              {/* Outcomes list */}
              <div className="mb-8 pt-5 border-t border-stone-200/50">
                <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-3">Core Shipped Achievements</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeProject.details.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-gray-400">
                      <CheckCircle className="w-4 h-4 text-brand-secondary shrink-0" />
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-stone-200/50 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-gray-500 block uppercase tracking-wider">PROJECT METRICS</span>
                  <span className="text-sm font-bold text-gray-100 font-heading">{activeProject.metrics}</span>
                </div>
                <button
                  onClick={() => {
                    setActiveProject(null);
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] text-xs font-bold text-white transition-all cursor-pointer"
                >
                  Consult on Similar Architecture
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
