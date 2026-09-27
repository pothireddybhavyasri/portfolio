import React from 'react';
import { portfolioData } from '../data/portfolio';
import { ExternalLink, Award } from 'lucide-react';

export default function Certifications() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-16 gsap-reveal">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Certifications & Learning</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-secondary to-accent rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gsap-stagger-container">
          {portfolioData.certifications.map((cert, index) => (
            <div 
              key={index} 
              className="gsap-stagger-item glass-card p-8 flex flex-col group hover:-translate-y-2 transition-transform duration-500 border-t-2 border-t-transparent hover:border-t-secondary relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 text-white/5 group-hover:text-secondary/10 transition-colors duration-500 transform group-hover:scale-110 pointer-events-none">
                <Award size={100} />
              </div>
              
              <div className="relative z-10 flex-grow flex flex-col">
                <div className="inline-block self-start px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-text-secondary tracking-widest uppercase mb-6">
                  {cert.status}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                  {cert.title}
                </h3>
                
                <p className="text-primary font-medium mb-6">
                  {cert.issuer}
                </p>
                
                {cert.details && cert.details.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {cert.details.map((detail, i) => (
                      <span key={i} className="text-xs font-medium bg-surface px-3 py-1.5 rounded text-text-tertiary">
                        {detail}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="mt-auto pt-4 flex flex-wrap gap-3">
                  {cert.links && cert.links.map((link, i) => (
                    <a 
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-white hover:text-accent transition-colors bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full border border-white/10"
                    >
                      <span>{link.text}</span>
                      <ExternalLink size={12} />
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
