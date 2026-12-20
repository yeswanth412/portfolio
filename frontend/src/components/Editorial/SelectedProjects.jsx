import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolio';
import ProjectDetailModal from './ProjectDetailModal';

export default function SelectedProjects() {
  const { projects, personal } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="w-full bg-[#F5F3EC] py-20 px-6 sm:px-12 md:px-16 border-b border-[#E7E4DC]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#C86D51] uppercase block mb-1">
              02 // SHOWCASE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#141414] leading-tight">
              SELECTED <span className="text-[#C86D51]">PROJECTS</span>
            </h2>
          </div>

          <p className="font-sans text-sm sm:text-base text-[#66645E] max-w-md leading-relaxed">
            A curated selection of Python backend platforms, full-stack systems, databases, and AI-powered media workflows.
          </p>

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase text-[#141414] hover:text-[#C86D51] transition-colors self-start md:self-end focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51] rounded"
          >
            <span>VIEW ALL PROJECTS</span>
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
          </a>
        </div>

        {/* 6-Card Responsive Editorial Grid (3x2 on desktop, 2x3 on tablet, 1x6 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between bg-white border border-[#E7E4DC] rounded-sm p-4 hover:border-[#C86D51] hover:shadow-xl transition-all duration-300"
            >
              <div>
                {/* Interactive Preview Trigger (Typographic Stage or Genuine Project Visual) */}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title} project details and architecture`}
                  className="w-full h-56 bg-[#202022] rounded-sm overflow-hidden relative mb-4 flex flex-col justify-between p-5 border border-[#303034] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51]"
                >
                  {project.image && (
                    <>
                      <img
                        src={project.image}
                        alt={project.imageAlt || `${project.title} preview`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#141414]/95 via-[#141414]/55 to-[#141414]/65"
                        aria-hidden="true"
                      />
                    </>
                  )}

                  <div className="relative z-10 flex flex-wrap justify-between items-center gap-2 text-[10px] font-mono text-[#D4D4D8] w-full">
                    <span className="tracking-widest uppercase text-[#C86D51] font-bold">
                      PROJECT // {project.number}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/60 border border-white/15 text-white font-mono text-[9px] tracking-wider uppercase">
                      {project.status || 'VERIFIED'}
                    </span>
                  </div>

                  <div className="text-white relative z-10" aria-hidden="true">
                    <span className="font-mono text-[10.5px] text-[#E6A08A] font-bold block mb-1 tracking-wider uppercase">
                      {project.category}
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-bold leading-tight group-hover:text-[#E6A08A] transition-colors block">
                      {project.title}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 relative z-10">
                    {project.technologies?.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-black/55 border border-white/15 text-[#F4F4F5]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies && project.technologies.length > 4 && (
                      <span className="text-[9.5px] font-mono px-2 py-0.5 rounded-full bg-black/55 border border-white/15 text-[#D4D4D8]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Subtle background number watermark (text fallback cards) */}
                  {!project.image && (
                    <div
                      className="absolute right-2 bottom-1 text-7xl font-display text-white/5 pointer-events-none select-none font-bold"
                      aria-hidden="true"
                    >
                      {project.number}
                    </div>
                  )}
                </button>

                {/* Card Meta Body */}
                <div className="flex items-start gap-3 mt-1">
                  <span className="font-serif text-2xl font-bold text-[#C86D51] leading-none pt-0.5" aria-hidden="true">
                    {project.number}
                  </span>
                  <div className="flex flex-col flex-1 min-w-0">
                    <h3 className="font-serif text-base font-bold text-[#141414] leading-snug">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#66645E]">
                      {project.category}
                    </span>
                    <p className="font-sans text-xs text-[#55524B] mt-2 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="mt-4 pt-3 border-t border-[#E7E4DC] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#141414] hover:text-[#C86D51] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51] rounded px-1 py-0.5"
                >
                  VIEW DETAILS →
                </button>

                <div className="flex items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} GitHub repository`}
                      className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#C86D51] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51] rounded px-1 py-0.5"
                    >
                      GITHUB ↗
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Watch ${project.title} video demo`}
                      className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#141414] hover:text-[#C86D51] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51] rounded px-1 py-0.5"
                    >
                      DEMO ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        key={selectedProject?.id || 'closed'}
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
