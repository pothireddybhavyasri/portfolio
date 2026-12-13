import React from 'react';
import { Award, ExternalLink, FolderGit2, Users, Trophy } from 'lucide-react';
import { experienceItems, foundationalRepos } from '../data/experience';
import { profile } from '../data/profile';

const categoryIcon = {
  Hackathon: Trophy,
  'Internship & Training': Award,
  'Campus & Community': Users,
} as const;

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="w-full border-b border-white/[0.08] bg-[#07090E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00A6D6]">
            Experience, Activities &amp; Achievements
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Hackathons, training, and campus work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A7B0BE]">
            Verified student experiences, team hackathon milestones, structured technical
            training, and college community contributions.
          </p>
        </div>

        <div className="mt-12 space-y-5">
          {experienceItems.map((item) => {
            const Icon = categoryIcon[item.category];
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-white/10 bg-[#0B0E14] p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#111621] text-[#00A6D6]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-full border border-[#00A6D6]/30 bg-[#00A6D6]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#38BDF8]">
                          {item.category}
                        </span>
                        {item.period && (
                          <span className="font-mono text-xs text-[#64748B]">{item.period}</span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#A7B0BE]">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  {item.linkUrl && item.linkLabel && (
                    <a
                      href={item.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#00A6D6]/50 hover:text-[#38BDF8]"
                    >
                      <span>{item.linkLabel}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:pl-14">
                  {item.summary}
                </p>

                <ul className="mt-3 space-y-1.5 sm:pl-14">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#94A3B8]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#64748B]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Compact Foundational Repositories */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#0B0E14] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <FolderGit2 size={18} className="text-[#00A6D6]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Foundational Repositories
                </h3>
                <p className="text-xs text-[#64748B]">
                  Earlier Java, SQL, and DSA practice repositories on GitHub
                </p>
              </div>
            </div>
            <a
              href={`${profile.links.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white"
            >
              <span>Browse all GitHub repositories</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {foundationalRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#111621]/70 p-4 transition-colors hover:border-[#00A6D6]/40"
              >
                <div>
                  <p className="font-mono text-xs font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8]">
                    {repo.name}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {repo.summary}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {repo.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/10 bg-[#0B0E14] px-2 py-0.5 font-mono text-[10px] text-[#A7B0BE]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
