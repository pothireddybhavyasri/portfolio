import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Github, Linkedin } from './icons';
import { Mail, Phone, MapPin } from 'lucide-react';

import ResumeButton from './ResumeButton';

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <div className="gsap-reveal mb-12">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8 tracking-tight">
            Let's Build Something.
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Have an opportunity, project idea, or collaboration in mind? Let's connect.
          </p>
        </div>

        <div className="gsap-reveal flex flex-col items-center gap-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-text-tertiary">
            <a href={`mailto:${portfolioData.identity.email}`} className="flex items-center gap-3 hover:text-white transition-colors group">
              <span className="p-3 bg-surface rounded-full group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <Mail size={20} />
              </span>
              <span>{portfolioData.identity.email}</span>
            </a>
            
            <a href={`tel:${portfolioData.identity.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 hover:text-white transition-colors group">
              <span className="p-3 bg-surface rounded-full group-hover:bg-secondary/20 group-hover:text-secondary transition-colors">
                <Phone size={20} />
              </span>
              <span>{portfolioData.identity.phone}</span>
            </a>
            
            <div className="flex items-center gap-3 group">
              <span className="p-3 bg-surface rounded-full group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                <MapPin size={20} />
              </span>
              <span>{portfolioData.identity.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4">
            <a 
              href={`mailto:${portfolioData.identity.email}`}
              className="px-8 py-3 bg-white text-background hover:bg-gray-200 rounded-full font-medium transition-colors"
            >
              Email Me
            </a>
            <a 
              href={portfolioData.identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-surface border border-white/10 hover:border-white/30 text-white rounded-full font-medium transition-colors"
            >
              LinkedIn
            </a>
            <a 
              href={portfolioData.identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-surface border border-white/10 hover:border-white/30 text-white rounded-full font-medium transition-colors"
            >
              GitHub
            </a>
          </div>
          
          <div className="mt-4">
            <ResumeButton />
          </div>
        </div>
      </div>
    </section>
  );
}
