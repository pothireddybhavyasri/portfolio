import React from 'react';
import { GraduationCap, Compass } from 'lucide-react';
import { profile } from '../data/profile';

const About: React.FC = () => {
  return (
    <section id="about" className="w-full border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00A6D6]">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Curious about how software works behind the interface.
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#A7B0BE]">
              <p>
                I’m <span className="font-medium text-[#F8FAFC]">{profile.name}</span>, a
                B.Tech Computer Science student at ACE Engineering College in Hyderabad. What
                keeps me drawn to software engineering is wanting to understand what happens
                beneath the surface—how user actions flow into validation, state updates, APIs,
                and databases.
              </p>
              <p>
                My learning started with C, Java, Python, and small desktop GUI utilities, then
                grew into building full-stack web applications with React, Next.js, Node.js, and
                FastAPI, as well as exploring cross-platform UI development in Flutter and Dart.
              </p>
              <p>
                Alongside building practical projects, I spend consistent time strengthening Data
                Structures and Algorithms in Java and exploring applied AI/ML—paying attention
                not just to whether a feature runs, but to the engineering decisions, trade-offs,
                and limitations behind it.
              </p>
            </div>
          </div>

          {/* Education & Focus */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#00A6D6]/30 bg-[#00A6D6]/10 text-[#00A6D6]">
                  <GraduationCap size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                    Education
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F8FAFC]">
                    {profile.education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#A7B0BE]">
                    {profile.education.institution}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#38BDF8]">
                    {profile.education.timeline}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FF2D75]/30 bg-[#FF2D75]/10 text-[#FF4F8B]">
                  <Compass size={20} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]">
                    Target Opportunities
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#F8FAFC]">
                    Where I’m looking to contribute and grow
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {profile.targetOpportunities.map((role) => (
                      <li
                        key={role}
                        className="rounded-md border border-white/10 bg-[#111621] px-3 py-1.5 text-xs font-medium text-[#CBD5E1]"
                      >
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
