import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import FeaturedProjects from './components/FeaturedProjects';
import EngineeringStories from './components/EngineeringStories';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetail from './components/ProjectDetail';
import { featuredProjects } from './data/projects';

function parseRouteSlug(pathname: string): string | undefined {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  if (!match) return undefined;
  return featuredProjects.some((p) => p.slug === match[1]) ? match[1] : undefined;
}

function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeSlug = useMemo(() => parseRouteSlug(pathname), [pathname]);
  const activeProject = useMemo(
    () => featuredProjects.find((project) => project.slug === activeSlug),
    [activeSlug]
  );

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} — Engineering Story | Pothireddy Bhavya Sri`;
    } else {
      document.title = 'Pothireddy Bhavya Sri — Computer Science Student & Software Developer';
    }
  }, [activeProject]);

  const navigateToStory = (slug: string) => {
    const targetPath = `/projects/${slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHomeSection = (sectionId = 'home') => {
    const isCurrentlyDetail = Boolean(activeProject);
    if (isCurrentlyDetail) {
      window.history.pushState({}, '', `/#${sectionId}`);
      setPathname('/');
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
      return;
    }

    if (sectionId === 'home') {
      window.history.replaceState({}, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      window.history.replaceState({}, '', `/#${sectionId}`);
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F8FAFC] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#00A6D6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050505]"
      >
        Skip to main content
      </a>

      <Navbar
        activeRouteSlug={activeProject?.slug}
        onNavigateHomeSection={navigateToHomeSection}
      />

      <main id="main-content" className="flex-1">
        {activeProject ? (
          <ProjectDetail
            project={activeProject}
            onBackHome={navigateToHomeSection}
            onOpenStory={navigateToStory}
          />
        ) : (
          <>
            <Hero onNavigateSection={navigateToHomeSection} />
            <About />
            <FeaturedProjects onOpenStory={navigateToStory} />
            <EngineeringStories onOpenStory={navigateToStory} />
            <Skills />
            <Experience />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
