import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Do you provide job placement assistance for training courses?',
      a: 'Yes, absolutely. Our dedicated placement cell provides 100% placement support. We run mock technical interviews, structure your GitHub portfolios, optimize your LinkedIn profile, and schedule interviews with tech startups and MNC placement partners in Mohali, Noida, and Gurgaon.'
    },
    {
      q: 'What makes Apex AI Labs different from other training institutes in Mohali?',
      a: 'We are Mohali\'s first AI-first agency. We don\'t teach generic, outdated code templates. Our training programs are created and led by active developers working on enterprise client projects. Our candidates build actual cloud deployments, integrate machine learning weights, and get hands-on internship experience in our development division.'
    },
    {
      q: 'Can we hire Apex AI Labs for custom AI or Web Development projects?',
      a: 'Yes, we are a fully operational IT development firm. We design custom Large Language Models, agentic automation scripts, microservices, and React/Next.js web and mobile applications for global startups and enterprises.'
    },
    {
      q: 'What are the prerequisites for joining the Advanced AI & Machine Learning programs?',
      a: 'While our basic coding tracks start from scratch, our advanced Artificial Intelligence and Generative AI specializations require a basic understanding of coding (preferably Python or JS) and high-school level algebra/matrices. You can take our Course Finder Quiz on this site to find your matching path.'
    },
    {
      q: 'Do you offer offline classroom sessions in Mohali?',
      a: 'Yes, we run both intensive offline classroom cohorts at our Mohali workspace and hybrid online interactive classrooms for students and working professionals looking to study remotely.'
    }
  ];

  return (
    <section id="faq" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#FAF8F5]/10 via-[#FAF8F5]/30 to-[#FAF8F5]/10">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            Got Questions?
          </h2>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-gray-100 mb-4">
            Frequently Asked Questions
          </h3>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIdx === index;
            return (
              <div
                key={index}
                className={`glass-panel rounded-3xl border transition-colors duration-300 ${
                  isOpen ? 'border-brand-secondary/30 bg-stone-500/5' : 'border-stone-200/20'
                }`}
              >
                {/* Accordion Trigger */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3 text-sm sm:text-base font-bold text-gray-100">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-brand-secondary' : 'text-gray-500'}`} />
                    <span>{faq.q}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-brand-secondary' : ''
                    }`}
                  />
                </button>

                {/* Accordion Content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-[300px] border-t border-stone-200/50' : 'max-h-0'
                  }`}
                >
                  <p className="p-6 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
