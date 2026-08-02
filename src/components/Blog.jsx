import React from 'react';
import { ArrowUpRight, BookOpen, Clock, Heart } from 'lucide-react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'Fine-Tuning Llama 3 on Local Business Datasets',
      desc: 'A complete technical breakdown of quantization, LoRA adapter configurations, and staging vector data pipelines.',
      category: 'Research & AI',
      time: '6 Min Read',
      likes: '48',
      img: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=500&q=80',
      date: 'Aug 02, 2026'
    },
    {
      id: 2,
      title: 'The Rise of Agentic Workflows vs Traditional Chatbots',
      desc: 'Why autonomous agent swarms running asynchronous tools are replacing simple question-answer chat templates.',
      category: 'System Design',
      time: '8 Min Read',
      likes: '96',
      img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=500&q=80',
      date: 'Jul 28, 2026'
    },
    {
      id: 3,
      title: 'Why Mohali is Becoming Punjab\'s AI IT Powerhouse',
      desc: 'An economic and technical inspection of Punjab\'s developing tech infrastructure and localized engineering capabilities.',
      category: 'Regional Ecosystem',
      time: '5 Min Read',
      likes: '34',
      img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80',
      date: 'Jul 15, 2026'
    }
  ];

  return (
    <section id="blog" className="py-24 relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-[30%] right-[-15%] w-[400px] h-[400px] rounded-full bg-brand-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3">
            AI Research & News
          </h2>
          <p className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-gray-100 mb-6">
            Insights from the Lab
          </p>
          <div className="h-[2px] w-20 bg-gradient-to-r from-brand-primary to-brand-secondary mx-auto" />
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="glass-panel rounded-3xl transition-all duration-300 overflow-hidden flex flex-col justify-between group shadow-lg"
            >
              <div>
                {/* Image */}
                <div className="relative h-[200px] overflow-hidden bg-white/5">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 filter brightness-90"
                  />
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FAF8F5]/85 backdrop-blur-md text-[9px] font-bold text-brand-secondary border border-stone-200/20">
                    {post.category}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-[10px] text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-primary" /> {post.time}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="font-heading text-base sm:text-lg font-bold text-gray-100 mb-3 group-hover:text-brand-secondary transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                    {post.desc}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 pt-0 border-t border-stone-200/50 mt-4 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 text-gray-500 font-semibold">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500/10" /> {post.likes}
                </span>
                
                <a
                  href="#blog"
                  className="flex items-center gap-1 text-brand-secondary hover:text-brand-primary transition-colors font-bold group/link"
                >
                  Read Article
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
