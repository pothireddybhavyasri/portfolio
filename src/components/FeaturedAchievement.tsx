import React, { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { Github } from './icons';
import { Cpu, Network } from 'lucide-react';

import { motion, useInView } from 'framer-motion';

export default function FeaturedAchievement() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = 170;
      const duration = 2000;
      const incrementTime = (duration / end);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView]);

  return (
    <section className="py-32 relative overflow-hidden" ref={containerRef}>
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="glass-card rounded-[2.5rem] p-8 md:p-16 border border-secondary/20 relative overflow-hidden group">
          
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Network size={400} />
          </div>
          
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full text-secondary font-bold text-sm tracking-wider uppercase mb-8">
                <Cpu size={16} />
                {portfolioData.featured.badge}
              </div>
              
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 leading-tight">
                {portfolioData.featured.title}
              </h2>
              
              <h3 className="text-xl md:text-2xl text-accent font-medium mb-8">
                {portfolioData.featured.subtitle}
              </h3>
              
              <p className="text-text-primary text-lg leading-relaxed mb-8">
                {portfolioData.featured.description}
              </p>
              
              <a 
                href={portfolioData.featured.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-background hover:bg-gray-200 rounded-full font-bold transition-colors"
              >
                <Github size={20} />
                View on GitHub
              </a>
            </div>
            
            <div className="w-full lg:w-1/2 flex flex-col gap-12">
              <div className="text-center p-8 bg-surface/50 rounded-3xl border border-white/5 backdrop-blur-md relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 to-transparent" />
                <h4 className="text-text-tertiary font-bold tracking-widest uppercase mb-4 relative z-10">
                  Winner Among
                </h4>
                <div className="text-7xl md:text-8xl font-display font-bold text-white relative z-10 mb-2">
                  {count}<span className="text-secondary">+</span>
                </div>
                <p className="text-text-secondary relative z-10 font-medium">Participating Teams</p>
              </div>
              
              <div>
                <h4 className="text-sm font-bold text-text-tertiary tracking-widest uppercase mb-6">
                  Core Architecture
                </h4>
                <div className="flex flex-wrap gap-3">
                  {portfolioData.featured.features.map((feature, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + (i * 0.1), duration: 0.5 }}
                      className="px-4 py-2 border border-white/10 rounded-lg bg-white/5 text-sm font-medium text-white shadow-lg"
                    >
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
