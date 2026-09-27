import React from 'react';
import { portfolioData } from '../data/portfolio';
import { Github } from './icons';
import { ExternalLink, ArrowRight } from 'lucide-react';


export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-20 gsap-reveal">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Selected Work</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-accent to-secondary rounded-full" />
        </div>

        <div className="flex flex-col gap-32">
          {portfolioData.projects.map((project, index) => (
            <div key={index} className="gsap-reveal group flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
              
              {/* Image/Visual Side */}
              <div className={`w-full lg:w-1/2 relative ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden glass-card p-1">
                  <div className="absolute inset-0 bg-surface/80 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  
                  {/* Abstract visualization for project since we don't have images */}
                  <div className="w-full h-full bg-gradient-to-br from-surface to-background flex flex-col items-center justify-center p-8 relative overflow-hidden">
                    <div className="absolute -inset-20 bg-gradient-to-r from-primary/10 via-secondary/5 to-transparent blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
                    <span className="text-[12rem] font-display font-bold text-white/5 select-none -translate-y-8 group-hover:scale-110 transition-transform duration-700">
                      {project.id}
                    </span>
                    
                    {(project as any).features && (
                      <div className="absolute bottom-8 left-8 right-8 z-20 flex justify-between items-end opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                        <div className="flex gap-2">
                          {(project as any).features.map((f: string) => (
                            <div key={f} className="text-xs font-bold text-accent tracking-widest uppercase border border-accent/30 px-2 py-1 rounded bg-surface/50 backdrop-blur-md">
                              {f}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className={`w-full lg:w-1/2 flex flex-col ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-sm font-bold text-accent tracking-widest">{project.id}</span>
                  {project.status && (
                    <span className="text-xs px-2 py-1 bg-white/10 text-white rounded uppercase tracking-wider">{project.status}</span>
                  )}
                  {(project as any).badge && (
                    <span className="text-xs px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded uppercase tracking-wider">{(project as any).badge}</span>
                  )}
                </div>
                
                <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-sm text-text-tertiary uppercase tracking-wider">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="space-y-4 mb-8">
                  <p className="text-lg text-text-primary">
                    <span className="text-primary font-medium">Problem:</span> {project.problem}
                  </p>
                  <p className="text-text-secondary leading-relaxed">
                    {project.description}
                  </p>
                  {(project as any).impact && (
                    <p className="text-text-secondary italic border-l-2 border-white/20 pl-4 mt-4">
                      {(project as any).impact}
                    </p>
                  )}
                </div>
                
                <div className="flex items-center gap-6 mt-auto">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-colors font-medium">
                      <Github size={18} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-accent transition-colors font-medium">
                      <ExternalLink size={18} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {(!project.github && !project.demo) && (
                    <div className="flex items-center gap-2 text-text-tertiary">
                      <span>Internal Project</span>
                    </div>
                  )}
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
