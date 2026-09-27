import React from 'react';
import { portfolioData } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        
        {/* Professional Summary */}
        <div className="mb-20 gsap-reveal glass-card p-8 md:p-12 border-l-4 border-l-primary shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-6 tracking-tight relative z-10">
            {portfolioData.summary.heading}
          </h2>
          <p className="text-xl md:text-2xl text-text-secondary leading-relaxed font-light relative z-10">
            {portfolioData.summary.content}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-16 items-start">
          
          <div className="md:w-1/3 gsap-reveal">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              {portfolioData.about.heading}
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full" />
          </div>
          
          <div className="md:w-2/3 flex flex-col gap-8">
            <div className="gsap-reveal text-lg text-text-secondary leading-relaxed">
              {portfolioData.about.content}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
              <div className="gsap-reveal glass-card p-6 border-l-2 border-l-primary">
                <h3 className="text-sm text-text-tertiary uppercase tracking-wider mb-4">Education</h3>
                <p className="text-lg font-medium text-white mb-1">{portfolioData.about.education.degree}</p>
                <p className="text-text-secondary mb-3">{portfolioData.about.education.institution}</p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-accent">{portfolioData.about.education.duration}</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full text-white font-medium">CGPA: {portfolioData.about.education.cgpa}</span>
                </div>
              </div>
              
              <div className="gsap-reveal glass-card p-6 border-l-2 border-l-secondary">
                <h3 className="text-sm text-text-tertiary uppercase tracking-wider mb-4">Core Focus</h3>
                <div className="flex flex-wrap gap-2">
                  {portfolioData.about.skills.slice(0, 5).map(skill => (
                    <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-text-secondary">
                      {skill}
                    </span>
                  ))}
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-text-secondary">
                    + more
                  </span>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
