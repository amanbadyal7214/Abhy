import React from 'react';

const TrustedBy = () => {
  // Inline SVGs for brand logos styled with CSS filter/opacity to fit the luxury look
  const partners = [
    { name: 'OpenAI', svg: (
      <svg className="h-6 text-gray-400 group-hover:text-brand-secondary transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.73 11.26a4.29 4.29 0 0 0-.25-2.07 4.28 4.28 0 0 0-1.78-2 4.41 4.41 0 0 0-2.61-.43 4.29 4.29 0 0 0-3.39-1.63 4.4 4.4 0 0 0-4.07 2.76 4.3 4.3 0 0 0-3-.42A4.29 4.29 0 0 0 4.8 9.53a4.34 4.34 0 0 0 .25 2.07 4.29 4.29 0 0 0 1.78 2 4.41 4.41 0 0 0 2.61.43 4.29 4.29 0 0 0 3.39 1.63 4.4 4.4 0 0 0 4.07-2.76 4.3 4.3 0 0 0 3 .42 4.29 4.29 0 0 0 1.83-2.06zM12 10.32l1.64-1.64 1.15.66v2.33l-2.79 1.61v-2.96zm-2.14.93l-.49 2.87-1.15-.66v-2.31l2.79-1.61v1.71zm.33-.8l2-1.15v2.3l-2 1.15v-2.3zm.82-3.14l1.64.95-1.64.95v-1.9zm3.62 4.37v1.9l-1.64-.95 1.64-.95zm.82.95v-2.3l2 1.15-2 1.15zm.65-2.28L18 8.84l1.15.66v2.33l-2.79 1.61V11.29z"/>
      </svg>
    )},
    { name: 'Stripe', svg: (
      <svg className="h-6 text-gray-400 group-hover:text-[#635BFF] transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M13.96 9.87c0-1.16-.94-1.46-2.18-1.46-1.52 0-3.19.46-3.19.46v1.94s1.42-.48 2.64-.48c.61 0 .76.12.76.43 0 .54-.53.69-1.44.89-1.68.37-3.69.96-3.69 3.01 0 1.9 1.54 2.85 3.3 2.85 1.72 0 3.12-.59 3.12-.59V19s-1.39.46-2.61.46c-.71 0-.89-.15-.89-.48 0-.58.61-.74 1.57-.96 1.78-.39 3.93-1.07 3.93-3.15V9.87z"/>
      </svg>
    )},
    { name: 'AWS', svg: (
      <svg className="h-6 text-gray-400 group-hover:text-amber-500 transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.79 14.86c-1.2.66-2.85.9-4.2.9-2.72 0-4.7-1.34-4.7-3.95 0-2.45 1.79-3.96 4.38-3.96.9 0 1.94.15 2.76.45v-.45c0-1.34-.6-2.02-2.17-2.02-1.2 0-2.48.37-3.52.97L5.5 7.15c1.35-.82 3.15-1.19 4.88-1.19 3.3 0 5.17 1.49 5.17 4.55v4.4c0 .9.37 1.34.75 1.34.3 0 .6-.15.9-.37l.6 1.05c-.53.52-1.35.9-2.18.9-.97-.01-1.58-.53-1.83-1.03z"/>
      </svg>
    )},
    { name: 'Vercel', svg: (
      <svg className="h-5 text-gray-400 group-hover:text-brand-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1L24 21H0L12 1Z"/>
      </svg>
    )},
    { name: 'Linear', svg: (
      <svg className="h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14H11V8h2v8z"/>
      </svg>
    )},
    { name: 'Google Cloud', svg: (
      <svg className="h-6 text-gray-400 group-hover:text-blue-400 transition-colors" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
      </svg>
    )},
  ];

  const placements = [
    { name: 'Infosys', logo: 'INFOSYS' },
    { name: 'TCS', logo: 'TATA CONSULTANCY SERVICES' },
    { name: 'Wipro', logo: 'WIPRO TECHNOLOGIES' },
    { name: 'Cognizant', logo: 'COGNIZANT' },
    { name: 'Accenture', logo: 'ACCENTURE' },
    { name: 'Capgemini', logo: 'CAPGEMINI' },
  ];

  return (
    <section className="py-16 border-y border-stone-200 bg-gradient-to-b from-stone-50 via-white to-stone-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-500">
          Empowering Core Stacks & Placements With
        </p>
      </div>

      {/* Row 1: Left scrolling partner tech platforms */}
      <div className="flex w-full overflow-hidden select-none">
        <div className="flex gap-20 py-4 animate-marquee whitespace-nowrap min-w-full">
          {Array.from({ length: 4 }).flatMap(() => partners).map((partner, index) => (
            <div key={index} className="flex items-center gap-2.5 group cursor-pointer justify-center">
              {partner.svg}
              <span className="text-sm font-semibold tracking-wide text-gray-500 group-hover:text-brand-primary transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Right scrolling placement partners */}
      <div className="flex w-full overflow-hidden select-none mt-4">
        <div className="flex gap-20 py-4 animate-marquee-reverse whitespace-nowrap min-w-full">
          {Array.from({ length: 4 }).flatMap(() => placements).map((company, index) => (
            <div key={index} className="flex items-center gap-3 group cursor-pointer">
              <div className="h-2 w-2 rounded-full bg-brand-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
              <span className="text-xs font-bold tracking-widest text-gray-500 group-hover:text-brand-primary transition-colors font-heading">
                {company.logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
