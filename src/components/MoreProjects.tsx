import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';
import { ExternalLink, Star, GitFork, Search } from 'lucide-react';
import { Github } from './icons';
import { motion, AnimatePresence } from 'framer-motion';

interface Repo {
  id: number;
  name: string;
  description: string;
  language: string;
  html_url: string;
  stargazers_count: number;
  fork: boolean;
  updated_at: string;
}

export default function MoreProjects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://api.github.com/users/pothireddybhavyasri/repos?sort=updated&per_page=100')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const languages = ['ALL', ...Array.from(new Set(repos.map(r => r.language).filter(Boolean)))];

  const filteredRepos = repos.filter(repo => {
    const matchesFilter = filter === 'ALL' || repo.language === filter;
    const matchesSearch = repo.name.toLowerCase().includes(search.toLowerCase()) || 
                          (repo.description && repo.description.toLowerCase().includes(search.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="py-24 relative bg-surface/30">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-12 gsap-reveal flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">More Projects</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-secondary to-primary rounded-full" />
          </div>
          <a 
            href="https://github.com/pothireddybhavyasri?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all text-sm font-medium border border-white/10 hover:border-white/20"
          >
            <Github size={16} />
            View All GitHub Repositories
          </a>
        </div>

        {/* Filters and Search */}
        <div className="mb-10 gsap-reveal flex flex-col lg:flex-row gap-6 justify-between items-center">
          <div className="flex flex-wrap gap-2 justify-center lg:justify-start w-full lg:w-auto">
            {languages.map(lang => (
              <button
                key={lang}
                onClick={() => setFilter(lang)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all ${
                  filter === lang 
                    ? 'bg-primary text-white border border-primary' 
                    : 'bg-surface text-text-secondary border border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
          
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary" size={16} />
            <input 
              type="text" 
              placeholder="Search repositories..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-surface border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white placeholder-text-tertiary focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-text-secondary">
            Unable to load repositories. Please visit GitHub directly.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredRepos.map(repo => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={repo.id}
                  className="glass-card p-6 flex flex-col group hover:-translate-y-1 transition-transform border border-white/5 hover:border-white/20"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors truncate pr-2">
                      {repo.name}
                    </h3>
                    {repo.fork && (
                      <span className="flex items-center gap-1 text-[10px] font-bold tracking-widest uppercase px-2 py-1 bg-surface border border-white/10 rounded text-text-tertiary">
                        <GitFork size={10} /> Fork
                      </span>
                    )}
                  </div>
                  
                  <p className="text-sm text-text-secondary mb-6 line-clamp-3 flex-grow">
                    {repo.description || "No description provided."}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <div className="flex items-center gap-4">
                      {repo.language && (
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-primary/80"></span>
                          <span className="text-xs font-medium text-text-tertiary">{repo.language}</span>
                        </div>
                      )}
                      {repo.stargazers_count > 0 && (
                        <div className="flex items-center gap-1 text-xs font-medium text-text-tertiary">
                          <Star size={12} className="text-accent" />
                          <span>{repo.stargazers_count}</span>
                        </div>
                      )}
                    </div>
                    
                    <a 
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-white hover:text-primary transition-colors flex items-center gap-1"
                    >
                      View on GitHub <ExternalLink size={12} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {filteredRepos.length === 0 && (
              <div className="col-span-full text-center py-12 text-text-tertiary">
                No repositories found matching your search.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
