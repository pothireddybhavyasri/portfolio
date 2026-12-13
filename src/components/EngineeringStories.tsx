import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { featuredProjects } from '../data/projects';

interface EngineeringStoriesProps {
  onOpenStory: (slug: string) => void;
}

const EngineeringStories: React.FC<EngineeringStoriesProps> = ({ onOpenStory }) => {
  return (
    <section
      id="stories"
      className="w-full border-b border-white/[0.08] bg-[#07090E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF4F8B]">
            Engineering Stories
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            How I think through problems, trade-offs, and limitations.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A7B0BE]">
            Beyond listing tools, these stories document why I built each project, the technical
            decisions behind it, where the prototype stops, and what I learned.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0E14] p-6 sm:p-7 transition-colors hover:border-[#FF2D75]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#64748B]">
                    STORY {project.order} · {project.context}
                  </span>
                  <BookOpen size={16} className="text-[#FF4F8B]" aria-hidden="true" />
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                  {project.storyTitle}
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#00A6D6]">
                      The Problem
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A7B0BE]">
                      {project.problemExplored}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.08] bg-[#111621]/70 p-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF4F8B]">
                      What This Project Taught Me
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
                      {project.whatItTaughtMe}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
                <span className="text-xs text-[#64748B]">
                  Full story · Decisions · Limitations
                </span>
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenStory(project.slug);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] transition-colors hover:text-white"
                >
                  <span>Read Full Story</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringStories;
