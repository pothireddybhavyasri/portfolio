import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Github, Linkedin } from './icons';
import { profile } from '../data/profile';

interface HeroProps {
  onNavigateSection: (sectionId: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigateSection }) => {
  return (
    <section
      id="home"
      className="w-full border-b border-white/[0.08] bg-gradient-to-b from-[#07090E] to-[#050505]"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:py-24">
        {/* Left Column: Identity & Intro */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00A6D6]/30 bg-[#00A6D6]/10 px-3.5 py-1.5 text-xs font-medium text-[#38BDF8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF2D75]" aria-hidden="true" />
            <span>{profile.name} · B.Tech CSE, ACE Engineering College</span>
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.95rem] lg:leading-[1.12]">
            Learning, building and understanding software{' '}
            <span className="text-[#00A6D6]">— one project at a time.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A7B0BE] sm:text-lg">
            {profile.heroIntro}
          </p>

          <p className="mt-4 font-mono text-xs leading-relaxed text-[#64748B]">
            {profile.positioning}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('projects');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00A6D6] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#38BDF8]"
            >
              <span>Explore Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#00A6D6]/60 hover:bg-white/[0.06]"
            >
              <Mail size={15} aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 bg-[#0B0E14] px-4 py-2.5 text-sm font-medium text-[#A7B0BE] transition-colors hover:border-white/25 hover:text-white"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 bg-[#0B0E14] px-4 py-2.5 text-sm font-medium text-[#A7B0BE] transition-colors hover:border-[#FF2D75]/50 hover:text-white"
            >
              <Linkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Right Column: Portrait */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] p-2.5 shadow-2xl shadow-black/60">
            <div className="overflow-hidden rounded-xl bg-[#111621]">
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width={768}
                height={1024}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1.5">
              <div>
                <p className="text-sm font-semibold text-[#F8FAFC]">{profile.name}</p>
                <p className="text-xs text-[#A7B0BE]">Hyderabad, India</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF2D75]/35 bg-[#FF2D75]/10 px-2.5 py-1 text-[11px] font-medium text-[#FF4F8B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF2D75]" aria-hidden="true" />
                Open to Internships
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
