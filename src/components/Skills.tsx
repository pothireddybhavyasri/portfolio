import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 gsap-reveal">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Skills & Tech</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-secondary to-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger-container">
          {portfolioData.skills.map((category, index) => (
            <div 
              key={index} 
              className="gsap-stagger-item group relative glass-card p-6 overflow-hidden transition-all duration-500 hover:border-white/20 hover:-translate-y-1"
            >
              {/* Subtle glowing orb in background on hover */}
              <div className="absolute -inset-10 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 rounded-full" />
              
              <h3 className="text-sm font-bold text-text-tertiary tracking-widest uppercase mb-6 relative z-10 group-hover:text-accent transition-colors">
                {category.category}
              </h3>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 bg-background border border-white/5 rounded-lg text-sm font-medium text-text-primary hover:border-primary/50 hover:bg-primary/10 hover:text-white transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
