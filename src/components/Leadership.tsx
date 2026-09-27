import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function Leadership() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-20 text-center gsap-reveal">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Leadership & Activities</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto" />
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
          {portfolioData.leadership.map((item, index) => (
            <div key={index} className="mb-12 relative pl-8 md:pl-0 gsap-reveal group">
              {/* Timeline dot */}
              <div className="absolute left-[-5px] md:left-[50%] md:-ml-[5px] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-background z-10 group-hover:scale-150 group-hover:bg-accent transition-transform duration-300" />
              
              <div className={`md:w-1/2 flex flex-col ${index % 2 === 0 ? 'md:pr-16 md:ml-0 md:text-right md:items-end' : 'md:pl-16 md:ml-auto md:text-left md:items-start'}`}>
                <span className="text-sm font-bold text-accent tracking-widest uppercase mb-2">
                  {item.duration}
                </span>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                  {item.role}
                </h3>
                <h4 className="text-text-secondary font-medium mb-4">
                  {item.organization}
                </h4>
                <p className="text-text-tertiary leading-relaxed bg-surface/50 p-6 rounded-2xl border border-white/5 backdrop-blur-sm group-hover:border-white/10 transition-colors">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
