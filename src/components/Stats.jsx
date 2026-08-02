import React, { useEffect, useState, useRef } from 'react';
import { Award, Zap, Code, ShieldCheck } from 'lucide-react';

const Counter = ({ target, duration = 1500, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const end = parseInt(target, 10);
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 10);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [hasStarted, target, duration]);

  return (
    <span ref={elementRef} className="font-heading font-bold text-3xl sm:text-5xl text-gray-100">
      {count}{suffix}
    </span>
  );
};

const Stats = () => {
  const statsList = [
    { target: '1000', label: 'Engineers Trained', suffix: '+', icon: Award, color: 'text-brand-secondary' },
    { target: '150', label: 'Products Shipped', suffix: '+', icon: Code, color: 'text-brand-primary' },
    { target: '98', label: 'Client Satisfaction', suffix: '%', icon: ShieldCheck, color: 'text-emerald-500' },
    { target: '15', label: 'Advanced Technologies', suffix: '+', icon: Zap, color: 'text-orange-500' }
  ];

  return (
    <section className="py-20 relative overflow-hidden bg-[#FAF8F5]/80 border-y border-stone-200">
      <div className="absolute inset-0 bg-radial-gradient from-brand-secondary/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center p-6 glass-panel rounded-3xl shadow-xl">
                <div className={`p-3 rounded-2xl bg-stone-500/5 border border-stone-200/20 mb-4 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="mb-2">
                  <Counter target={stat.target} suffix={stat.suffix} />
                </div>
                <span className="text-xs sm:text-sm text-gray-400 font-medium tracking-wide">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
