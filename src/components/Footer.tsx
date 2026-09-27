import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Github, Linkedin } from './icons';
import { Mail } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 relative z-10 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h3 className="text-xl font-display font-bold text-white tracking-tight">
              {portfolioData.identity.name}
            </h3>
            <p className="text-sm text-text-tertiary mt-1">
              Built with React • GSAP • Three.js
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <a href={portfolioData.identity.github} target="_blank" rel="noopener noreferrer" className="text-text-tertiary hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href={portfolioData.identity.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-tertiary hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${portfolioData.identity.email}`} className="text-text-tertiary hover:text-white transition-colors">
              <Mail size={20} />
            </a>
          </div>
          
          <div className="text-sm text-text-tertiary">
            &copy; 2026 Bhavya Sri
          </div>
          
        </div>
      </div>
    </footer>
  );
}
