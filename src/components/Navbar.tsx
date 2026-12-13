import React, { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

export interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stories', label: 'Engineering Stories' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeRouteSlug?: string;
  onNavigateHomeSection: (sectionId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeRouteSlug, onNavigateHomeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (activeRouteSlug) return;

    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeRouteSlug]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(sectionId);
    onNavigateHomeSection(sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || activeRouteSlug
          ? 'border-b border-white/[0.08] bg-[#050505]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#050505]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="/#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F8FAFC] hover:text-white"
        >
          <span
            className="h-2.5 w-2.5 rounded-sm bg-[#00A6D6]"
            aria-hidden="true"
          />
          <span className="font-display text-base">Bhavya Sri</span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeRouteSlug
              ? item.id === 'stories'
              : activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`rounded-md px-3 py-2 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-white/[0.07] text-[#F8FAFC]'
                    : 'text-[#A7B0BE] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#00A6D6]/40 bg-[#00A6D6]/10 px-3.5 py-2 text-xs font-semibold text-[#38BDF8] transition-colors hover:border-[#00A6D6] hover:bg-[#00A6D6]/20 hover:text-white"
          >
            <FileText size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#F8FAFC] hover:bg-white/[0.08] lg:hidden"
          >
            {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/[0.08] bg-[#080A0F] px-5 py-4 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeRouteSlug
                ? item.id === 'stories'
                : activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#00A6D6]/15 text-[#38BDF8]'
                      : 'text-[#A7B0BE] hover:bg-white/[0.05] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
