import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { portfolioData } from '../data/portfolio';
import ResumeButton from './ResumeButton';
import { Github, Linkedin } from './icons';
import { Mail } from 'lucide-react';

import { motion } from 'framer-motion';

// Lazy load ThreeScene to improve initial performance
const ThreeScene = React.lazy(() => import('./ThreeScene'));

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-60 md:opacity-100 right-0 md:left-1/2 pointer-events-none">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={0.5} />
            <ThreeScene />
          </Canvas>
        </Suspense>
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 5.5, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div>
              <p className="text-accent font-medium tracking-wider uppercase mb-2">
                {portfolioData.hero.greeting}
              </p>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight">
                {portfolioData.identity.name}
              </h1>
            </div>
            
            <h2 className="text-2xl md:text-3xl text-text-secondary font-medium leading-snug max-w-xl">
              {portfolioData.hero.headline}
            </h2>
            
            <p className="text-text-tertiary text-lg max-w-lg leading-relaxed">
              {portfolioData.hero.subtitle}
            </p>
            
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a href="#projects" className="inline-flex items-center justify-center px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-full transition-all font-medium backdrop-blur-sm">
                View Projects
              </a>
              <ResumeButton />
            </div>
            
            <div className="flex items-center gap-6 pt-8">
              <a href={portfolioData.identity.github} target="_blank" rel="noopener noreferrer" className="text-text-tertiary hover:text-white transition-colors">
                <Github size={24} />
              </a>
              <a href={portfolioData.identity.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-tertiary hover:text-white transition-colors">
                <Linkedin size={24} />
              </a>
              <a href={`mailto:${portfolioData.identity.email}`} className="text-text-tertiary hover:text-white transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 6, ease: "easeOut" }}
            className="hidden lg:flex justify-center relative"
          >
            <div className="relative w-80 h-[26rem] rounded-2xl overflow-hidden glass p-2 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />
              <img 
                src={portfolioData.identity.photo} 
                alt={portfolioData.identity.name} 
                className="w-full h-full object-cover rounded-xl filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 7, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-text-tertiary uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-text-tertiary to-transparent" />
      </motion.div>
    </section>
  );
}
