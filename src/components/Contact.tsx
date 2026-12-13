import React from 'react';
import { Code2, FileText, Mail } from 'lucide-react';
import { Github, Linkedin } from './icons';
import { profile } from '../data/profile';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="w-full py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF4F8B]">
          Contact
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Have an opportunity or an interesting problem to discuss?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#A7B0BE] sm:text-lg">
          I'm open to learning opportunities, software development internships, collaborations
          and conversations around building practical software.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00A6D6] px-5 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#38BDF8]"
          >
            <Linkedin size={16} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0B0E14] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-white/30 hover:bg-[#111621]"
          >
            <Github size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={`mailto:${profile.links.email}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0B0E14] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#00A6D6]/50 hover:bg-[#111621]"
          >
            <Mail size={16} aria-hidden="true" />
            <span>{profile.links.email}</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0B0E14] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#FF2D75]/50 hover:bg-[#111621]"
          >
            <FileText size={16} aria-hidden="true" />
            <span>Resume (PDF)</span>
          </a>

          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0B0E14] px-5 py-2.5 text-sm font-medium text-[#A7B0BE] transition-colors hover:border-white/30 hover:text-white"
          >
            <Code2 size={16} aria-hidden="true" />
            <span>LeetCode</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
