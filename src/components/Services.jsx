import React, { useState } from 'react';
import { Brain, Cpu, Globe, Smartphone, Cloud, PenTool, Bot, Database, Sparkles, Terminal, Settings, LineChart, X, Check } from 'lucide-react';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'ai-dev',
      title: 'AI Development',
      desc: 'Bespoke LLMs, agentic systems, and neural networks custom trained for your workflow.',
      icon: Brain,
      color: 'text-brand-secondary',
      glow: 'shadow-[0_0_15px_rgba(0,229,255,0.15)]',
      details: {
        subtitle: 'Enterprise LLMs & Autonomous Agents',
        longDesc: 'We build custom AI models, agentic workflows, and predictive systems. From training foundational weights to prompt engineering and semantic retrieval, we embed intelligence directly into your systems.',
        techs: ['OpenAI API', 'LangChain', 'LlamaIndex', 'PyTorch', 'Hugging Face'],
        deliverables: ['Custom LLM fine-tuning', 'Vector database configuration (Pinecone/Milvus)', 'Autonomous multi-agent swarms', 'API integration architectures'],
        timeline: '6-12 Weeks'
      }
    },
    {
      id: 'software',
      title: 'Custom Software',
      desc: 'High-performance, secure software architectures built to scale with your organization.',
      icon: Cpu,
      color: 'text-brand-primary',
      glow: 'shadow-[0_0_15px_rgba(108,99,255,0.15)]',
      details: {
        subtitle: 'Bespoke Systems Architecture',
        longDesc: 'We craft production-grade, microservice-based custom business tools designed to sustain heavy loads. Security, redundancy, and zero-downtime integration are baked in.',
        techs: ['Go', 'Rust', 'Java Spring Boot', 'NestJS', 'Docker', 'Kubernetes'],
        deliverables: ['Scalable backend microservices', 'Database migration & optimization', 'Legacy application modernization', 'API Gateway implementation'],
        timeline: '8-16 Weeks'
      }
    },
    {
      id: 'mern',
      title: 'MERN Stack Development',
      desc: 'Dynamic, rapid-load full stack web applications powered by Mongo, Express, React, and Node.',
      icon: Globe,
      color: 'text-emerald-400',
      glow: 'shadow-[0_0_15px_rgba(52,211,153,0.15)]',
      details: {
        subtitle: 'Modern Full-Stack Applications',
        longDesc: 'We develop beautiful, state-of-the-art web dashboards, e-commerce networks, and portal systems utilizing Mongo, Express, React, and Node.js. SEO optimized, highly interactive, and fast.',
        techs: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
        deliverables: ['Fully responsive UI layouts', 'Robust JWT and OAuth authorization systems', 'Real-time WebSockets integration', 'GraphQL / RESTful API frameworks'],
        timeline: '4-8 Weeks'
      }
    },
    {
      id: 'mobile',
      title: 'Mobile App Development',
      desc: 'Stunning cross-platform iOS & Android mobile systems via React Native.',
      icon: Smartphone,
      color: 'text-orange-400',
      glow: 'shadow-[0_0_15px_rgba(251,146,60,0.15)]',
      details: {
        subtitle: 'High-Fidelity Mobile Systems',
        longDesc: 'Get native performance with single-codebase velocity. We compile fluid, responsive mobile interfaces running perfectly on iOS and Android devices, integrated with hardware SDKs.',
        techs: ['React Native', 'Expo', 'Swift', 'Kotlin', 'Redux Toolkit', 'Firebase'],
        deliverables: ['App Store & Play Store publishing', 'Push notification configuration', 'Offline storage & data sync', 'Biometric authentication integration'],
        timeline: '6-10 Weeks'
      }
    },
    {
      id: 'cloud',
      title: 'Cloud Solutions & DevOps',
      desc: 'Robust AWS, Azure, and GCP setups incorporating secure CI/CD pipelines.',
      icon: Cloud,
      color: 'text-blue-400',
      glow: 'shadow-[0_0_15px_rgba(96,165,250,0.15)]',
      details: {
        subtitle: 'Secure, Infinite Cloud Scale',
        longDesc: 'Automate your testing, security, and deployment pipelines. We implement Terraform configurations, container orchestrations, and cloud networks that scale automatically under load.',
        techs: ['AWS', 'Azure', 'Terraform', 'Docker', 'GitHub Actions', 'Jenkins'],
        deliverables: ['Infrastructure as Code (IaC) templates', 'Auto-scaling load balancers', 'CI/CD pipeline implementation', 'Cloud cost optimization audits'],
        timeline: '3-6 Weeks'
      }
    },
    {
      id: 'uiux',
      title: 'UI/UX Design',
      desc: 'Apple-inspired luxury Figma designs, wireframes, and digital design systems.',
      icon: PenTool,
      color: 'text-[#E040FB]',
      glow: 'shadow-[0_0_15px_rgba(224,64,251,0.15)]',
      details: {
        subtitle: 'Futuristic Visual Design Systems',
        longDesc: 'We don’t do templates. We build visual identities, brand guidelines, and high-fidelity clickable Figma designs based on conversion optimization, glassmorphism, and Apple guidelines.',
        techs: ['Figma', 'Adobe Creative Suite', 'Spline 3D', 'Principle', 'Framing'],
        deliverables: ['Interactive design wireframes', 'Complete Tailwind-compatible design tokens', 'Interactive prototypes', 'High-end SVG asset packages'],
        timeline: '3-5 Weeks'
      }
    },
    {
      id: 'chatbots',
      title: 'AI Chatbots & Agents',
      desc: 'Intelligent, conversational chatbot interfaces trained on your company data.',
      icon: Bot,
      color: 'text-indigo-400',
      glow: 'shadow-[0_0_15px_rgba(129,140,248,0.15)]',
      details: {
        subtitle: 'Enterprise Chatbot Automation',
        longDesc: 'Reduce customer support overhead. We build conversational tools linked to vector indexes of your databases and help center docs to provide instant answers and handle customer booking requests.',
        techs: ['Flowise', 'Dify', 'Rasa', 'OpenAI Assistants API', 'Pinecone'],
        deliverables: ['CRM integration (Hubspot/Salesforce)', 'Multi-channel deployment (Web, WhatsApp, Slack)', 'Analytics dashboards', 'Secure database querying engines'],
        timeline: '3-5 Weeks'
      }
    },
    {
      id: 'analytics',
      title: 'Data & ML Analytics',
      desc: 'Deep data insights, pipelines, and predictive algorithms driving growth.',
      icon: Database,
      color: 'text-pink-400',
      glow: 'shadow-[0_0_15px_rgba(244,114,182,0.15)]',
      details: {
        subtitle: 'Data Engineering & Predictive Analytics',
        longDesc: 'Extract value from structured and unstructured telemetry. We write ETL processes, predictive models, and clean dashboard charts representing key user indicators.',
        techs: ['Python', 'Pandas', 'scikit-learn', 'PostgreSQL', 'Tableau', 'PowerBI'],
        deliverables: ['Machine learning regression/classification models', 'Interactive business intelligence reports', 'Scalable ETL pipelines', 'Database index optimization'],
        timeline: '5-9 Weeks'
      }
    }
  ];

  // Mouse Spotlight Effect Handler
  const handleMouseMove = (e, index) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Visual background elements */}
      <div className="absolute top-[20%] right-[-10%] w-[350px] h-[350px] bg-brand-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Services & Solutions
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Future-Proof IT Services
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onMouseMove={(e) => handleMouseMove(e, index)}
                className="spotlight-card glass-panel p-8 rounded-3xl transition-all duration-500 shadow-xl group cursor-pointer flex flex-col justify-between h-[300px]"
                onClick={() => setSelectedService(service)}
              >
                <div>
                  {/* Glowing Icon Container */}
                  <div className={`w-12 h-12 rounded-2xl bg-stone-500/5 border border-stone-200/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ${service.glow}`}>
                    <Icon className={`w-6 h-6 ${service.color}`} />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-gray-100 mb-3 group-hover:text-brand-secondary transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between text-xs font-bold text-brand-secondary group-hover:text-brand-primary transition-colors">
                  <span>Learn More</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-[#FAF8F5]/85 backdrop-blur-md animate-fade-in">
          <div className="glass-panel w-full max-w-2xl rounded-3xl border border-stone-200 overflow-hidden relative shadow-2xl animate-scale-up">
            
            {/* Modal Glow Header */}
            <div className="h-1.5 w-full bg-gradient-to-r from-brand-primary to-brand-secondary" />

            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-stone-500/5 border border-stone-200/20 text-gray-400 hover:text-brand-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20 shadow-lg`}>
                  <selectedService.icon className={`w-7 h-7 ${selectedService.color}`} />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-bold text-gray-100">{selectedService.title}</h3>
                  <p className="text-xs text-brand-secondary font-semibold uppercase tracking-wider mt-0.5">
                    {selectedService.details.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-700 leading-relaxed mb-6">
                {selectedService.details.longDesc}
              </p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-3">Core Stack We Deploy</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.details.techs.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-lg bg-stone-500/5 border border-stone-200/20 text-xs text-gray-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables Grid */}
              <div className="mb-8">
                <h4 className="text-xs font-bold text-gray-100 uppercase tracking-wider mb-3">Key Project Deliverables</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedService.details.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                      <Check className="w-4 h-4 text-brand-secondary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer details */}
              <div className="pt-6 border-t border-stone-200/50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Average Duration</span>
                  <span className="text-sm font-bold text-gray-100 font-heading">{selectedService.details.timeline}</span>
                </div>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    // scroll to contact
                    const element = document.getElementById('contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-[#B91C1C] hover:shadow-[0_0_20px_rgba(210,20,58,0.2)] text-xs font-bold text-white transition-all"
                >
                  Consult Our Architect
                </button>
              </div>

            </div>

          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
