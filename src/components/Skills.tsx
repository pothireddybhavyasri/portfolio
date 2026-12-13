import React from 'react';
import { BookOpen } from 'lucide-react';
import { skillCategories, learningAreas } from '../data/skills';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="w-full border-b border-white/[0.08] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#00A6D6]">
            Technical Skills
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Tools I’ve built with, and areas I’m actively learning.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A7B0BE]">
            An honest view of the languages, frameworks, and tools used across my projects and
            coursework—separated from the broader engineering areas I am currently exploring.
          </p>
        </div>

        {/* Technologies Used */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="rounded-2xl border border-white/10 bg-[#0B0E14] p-6"
            >
              <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                {category.category}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{category.note}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-[#111621] px-3 py-1.5 text-xs font-medium text-[#CBD5E1]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Learning Areas */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <BookOpen size={17} className="text-[#FF4F8B]" aria-hidden="true" />
            <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
              Currently Exploring &amp; Learning Areas
            </h3>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-[#FF2D75]/20 bg-[#0B0E14] p-5"
              >
                <p className="font-display text-base font-semibold text-[#F8FAFC]">
                  {area.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A7B0BE]">{area.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
