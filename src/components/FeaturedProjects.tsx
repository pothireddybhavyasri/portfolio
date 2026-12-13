import React from 'react';
import { ArrowRight, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Github } from './icons';
import { featuredProjects } from '../data/projects';

interface FeaturedProjectsProps {
  onOpenStory: (slug: string) => void;
}

const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onOpenStory }) => {
  return (
    <section id="projects" className="w-full border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00A6D6]">
            Featured Projects
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Four projects built to explore real engineering problems.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A7B0BE]">
            Each project includes verified source/demo links and a dedicated Engineering Story
            explaining the problem, technical decisions, limitations, and what I learned.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] transition-colors hover:border-[#00A6D6]/40"
            >
              {/* Real Application Screenshot */}
              <div className="border-b border-white/[0.08] bg-[#080A0F] p-3">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenStory(project.slug);
                  }}
                  className="block overflow-hidden rounded-xl border border-white/[0.08] bg-[#111621]"
                >
                  <img
                    src={project.screenshot}
                    alt={project.screenshotAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.015]"
                  />
                </a>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#00A6D6]">
                    PROJECT {project.order}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#111621] px-2.5 py-1 text-[11px] font-medium text-[#A7B0BE]">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A7B0BE]">
                  {project.summary}
                </p>

                {/* Verified Features */}
                <ul className="mt-5 space-y-2">
                  {project.features.slice(0, 3).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-[#00A6D6]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {project.verificationNote && (
                  <p className="mt-4 rounded-lg border border-[#FF2D75]/20 bg-[#FF2D75]/[0.05] px-3 py-2 text-xs leading-relaxed text-[#F8FAFC]/85">
                    {project.verificationNote}
                  </p>
                )}

                {/* Technology Badges */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-[#111621] px-2.5 py-1 font-mono text-[11px] text-[#A7B0BE]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Always-visible Action Links */}
                <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-5 mt-6">
                  <a
                    href={`/projects/${project.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenStory(project.slug);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#00A6D6] px-4 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#38BDF8]"
                  >
                    <span>Read Engineering Story</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#00A6D6]/60 hover:bg-white/[0.06]"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                    >
                      <Github size={14} aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
