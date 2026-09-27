import React from 'react';
import { portfolioData } from '../data/portfolio';
import { FileText, Download } from 'lucide-react';

interface ResumeButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'navbar';
}

const ResumeButton: React.FC<ResumeButtonProps> = ({ className = '', variant = 'primary' }) => {
  if (variant === 'navbar') {
    return (
      <a 
        href={portfolioData.identity.resume}
        download="Bhavya-Sri-Pothireddy-Resume.pdf"
        className={`flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all text-sm font-medium border border-white/10 hover:border-white/20 ${className}`}
      >
        <Download size={14} />
        <span>Resume</span>
      </a>
    );
  }

  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
      <a 
        href={portfolioData.identity.resume}
        download="Bhavya-Sri-Pothireddy-Resume.pdf"
        className="group relative flex items-center justify-center gap-2 px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-full transition-all overflow-hidden font-medium"
      >
        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
        <Download size={18} />
        <span>Download Resume</span>
      </a>
      
      <a 
        href={portfolioData.identity.resume}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 px-8 py-3 bg-transparent hover:bg-white/5 border border-white/20 hover:border-white/40 text-white rounded-full transition-all font-medium"
      >
        <FileText size={18} />
        <span>View Resume</span>
      </a>
    </div>
  );
};

export default ResumeButton;
