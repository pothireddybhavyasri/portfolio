import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Briefcase, ExternalLink } from 'lucide-react';

export default function Opportunities() {
  if (!portfolioData.opportunities || portfolioData.opportunities.length === 0) return null;

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 gsap-reveal">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Experience & Opportunities</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 gsap-stagger-container">
          {portfolioData.opportunities.map((opp, index) => (
            <div 
              key={index} 
              className="gsap-stagger-item glass-card p-8 group hover:-translate-y-2 transition-transform duration-500 border-l-2 border-l-transparent hover:border-l-primary relative overflow-hidden"
            >
              <div className="absolute -right-6 -bottom-6 text-white/5 group-hover:text-primary/10 transition-colors duration-500 transform group-hover:scale-110 pointer-events-none">
                <Briefcase size={120} />
              </div>
              
              <div className="relative z-10">
                <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-accent tracking-widest uppercase mb-6">
                  {opp.status}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                  {opp.title}
                </h3>
                
                <p className="text-primary font-medium mb-6 text-lg">
                  {opp.organization}
                </p>
                
                {opp.details && opp.details.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {opp.details.map((detail, i) => (
                      <span key={i} className="text-sm font-medium bg-surface px-4 py-2 rounded text-text-secondary border border-white/5">
                        {detail}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex flex-wrap gap-3">
                  {opp.links && opp.links.map((link, i) => (
                    <a 
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-primary transition-colors bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full border border-white/10"
                    >
                      <span>{link.text}</span>
                      <ExternalLink size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
