import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Intro from './components/Intro';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import FeaturedAchievement from './components/FeaturedAchievement';
import MoreProjects from './components/MoreProjects';
import Leadership from './components/Leadership';
import Certifications from './components/Certifications';
import Opportunities from './components/Opportunities';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import { initScrollAnimations } from './animations/gsap';

function App() {
  useEffect(() => {
    // Small delay to ensure DOM is ready and intro is playing
    const timer = setTimeout(() => {
      initScrollAnimations();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative bg-background min-h-screen text-text-primary selection:bg-primary/30 font-sans">
      <div className="noise-bg" />
      <ScrollProgress />
      <Intro />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <FeaturedAchievement />
        <MoreProjects />
        <Leadership />
        <Certifications />
        <Opportunities />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
