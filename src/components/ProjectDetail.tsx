import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Compass,
  ExternalLink,
  Layers,
  Lightbulb,
  Wrench,
} from 'lucide-react';
import { Github } from './icons';
import { featuredProjects } from '../data/projects';
import type { ProjectItem } from '../data/projects';

interface ProjectDetailProps {
  project: ProjectItem;
  onBackHome: (sectionId?: string) => void;
  onOpenStory: (slug: string) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  onBackHome,
  onOpenStory,
}) => {
  const currentIndex = featuredProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? featuredProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < featuredProjects.length - 1
      ? featuredProjects[currentIndex + 1]
      : null;

  return (
    <article className="w-full py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Back Link */}
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault();
            onBackHome('projects');
          }}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#A7B0BE] transition-colors hover:text-[#38BDF8]"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Featured Projects</span>
        </a>

        {/* 1. Project Title & 2. One-line Summary */}
        <header className="mt-8 border-b border-white/[0.08] pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#00A6D6]">
              Engineering Story {project.order}
            </span>
            <span className="rounded-full border border-white/10 bg-[#0B0E14] px-3 py-1 text-xs font-medium text-[#A7B0BE]">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
            {project.storyTitle}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#A7B0BE]">
            {project.summary}
          </p>

          {/* 4. Live Demo and GitHub Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00A6D6] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#38BDF8]"
              >
                <ExternalLink size={16} aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 hover:bg-white/[0.08]"
              >
                <Github size={16} aria-hidden="true" />
                <span>View GitHub Repository</span>
              </a>
            )}
          </div>
        </header>

        {/* 3. Project Screenshot */}
        <section aria-label="Project preview" className="mt-10">
          <div
            className={`grid gap-6 ${
              project.secondaryScreenshot ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
            }`}
          >
            <figure
              className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] p-3 ${
                project.secondaryScreenshot ? 'lg:col-span-8' : ''
              }`}
            >
              <img
                src={project.screenshot}
                alt={project.screenshotAlt}
                className="w-full rounded-xl border border-white/[0.08] object-cover object-top"
              />
              <figcaption className="px-2 pt-3 pb-1 text-xs text-[#64748B]">
                {project.screenshotCaption}
              </figcaption>
            </figure>

            {project.secondaryScreenshot && (
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] p-3 lg:col-span-4">
                <img
                  src={project.secondaryScreenshot}
                  alt={project.secondaryScreenshotAlt || project.screenshotAlt}
                  className="mx-auto max-h-[380px] rounded-xl border border-white/[0.08] object-contain"
                />
                <figcaption className="px-2 pt-3 pb-1 text-center text-xs text-[#64748B]">
                  Mobile responsive layout from the Flutter app.
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 8 Columns: Story Narrative */}
          <div className="space-y-12 lg:col-span-8">
            {/* 5. Problem Explored */}
            <section className="rounded-2xl border border-white/10 bg-[#0B0E14] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#00A6D6]">
                <Compass size={18} aria-hidden="true" />
                <h2 className="font-mono text-xs uppercase tracking-[0.16em]">
                  Problem Explored
                </h2>
              </div>
              <p className="mt-4 text-base leading-relaxed text-[#E2E8F0]">
                {project.problemExplored}
              </p>
            </section>

            {/* 6. Full Approved Engineering Story */}
            <section>
              <h2 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                The Engineering Story
              </h2>
              <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#CBD5E1] sm:text-[1.0625rem]">
                {project.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-[#FF2D75]/30 bg-[#FF2D75]/[0.06] p-6">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4F8B]">
                  What this project taught me
                </p>
                <p className="mt-2.5 text-base font-medium leading-relaxed text-[#F8FAFC]">
                  {project.whatItTaughtMe}
                </p>
              </div>
            </section>

            {/* 9. Important Technical Decisions */}
            <section className="border-t border-white/[0.08] pt-10">
              <div className="flex items-center gap-2.5 text-[#00A6D6]">
                <Wrench size={18} aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  Important Technical Decisions
                </h2>
              </div>
              <ul className="mt-5 space-y-3.5">
                {project.technicalDecisions.map((decision) => (
                  <li
                    key={decision}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4 text-sm leading-relaxed text-[#CBD5E1]"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#00A6D6]"
                      aria-hidden="true"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 10. Limitations and Learning */}
            <section className="border-t border-white/[0.08] pt-10">
              <div className="flex items-center gap-2.5 text-[#FF4F8B]">
                <AlertCircle size={18} aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  Limitations &amp; Honest Notes
                </h2>
              </div>
              <ul className="mt-5 space-y-3.5">
                {project.limitationsAndLearning.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4 text-sm leading-relaxed text-[#A7B0BE]"
                  >
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF4F8B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 11. What I Would Improve Next */}
            <section className="border-t border-white/[0.08] pt-10">
              <div className="flex items-center gap-2.5 text-[#38BDF8]">
                <Lightbulb size={18} aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  What I Would Improve Next
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {project.nextImprovements.map((nextItem) => (
                  <li
                    key={nextItem}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4 text-sm leading-relaxed text-[#CBD5E1]"
                  >
                    <ArrowRight
                      size={15}
                      className="mt-0.5 shrink-0 text-[#00A6D6]"
                      aria-hidden="true"
                    />
                    <span>{nextItem}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right 4 Columns: Tech Stack & Key Features */}
          <aside className="space-y-6 lg:col-span-4">
            {/* 7. Technologies Used */}
            <div className="rounded-2xl border border-white/10 bg-[#0B0E14] p-6">
              <div className="flex items-center gap-2 text-[#00A6D6]">
                <Layers size={17} aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Technologies Used
                </h2>
              </div>

              <div className="mt-5 space-y-5">
                {project.technologyGroups.map((group) => (
                  <div key={group.label}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                      {group.label}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#111621] px-2.5 py-1 font-mono text-[11px] text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. Key Features */}
            <div className="rounded-2xl border border-white/10 bg-[#0B0E14] p-6">
              <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                Key Features
              </h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A7B0BE]"
                  >
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-[#00A6D6]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0B0E14] p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                Project Context
              </p>
              <p className="mt-2 text-sm font-medium text-[#F8FAFC]">{project.context}</p>
              {project.verificationNote && (
                <p className="mt-2 text-xs leading-relaxed text-[#A7B0BE]">
                  {project.verificationNote}
                </p>
              )}
            </div>
          </aside>
        </div>

        {/* Next / Previous Story Navigation */}
        <nav
          aria-label="Other engineering stories"
          className="mt-16 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-10 sm:grid-cols-2"
        >
          {prevProject ? (
            <a
              href={`/projects/${prevProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenStory(prevProject.slug);
              }}
              className="group flex flex-col rounded-xl border border-white/10 bg-[#0B0E14] p-5 transition-colors hover:border-[#00A6D6]/50"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B]">
                <ArrowLeft size={13} aria-hidden="true" />
                Previous Story
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                {prevProject.title} — {prevProject.subtitle}
              </span>
            </a>
          ) : (
            <div />
          )}

          {nextProject && (
            <a
              href={`/projects/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onOpenStory(nextProject.slug);
              }}
              className="group flex flex-col items-start sm:items-end rounded-xl border border-white/10 bg-[#0B0E14] p-5 text-left sm:text-right transition-colors hover:border-[#00A6D6]/50"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#64748B]">
                Next Story
                <ArrowRight size={13} aria-hidden="true" />
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                {nextProject.title} — {nextProject.subtitle}
              </span>
            </a>
          )}
        </nav>
      </div>
    </article>
  );
};

export default ProjectDetail;
