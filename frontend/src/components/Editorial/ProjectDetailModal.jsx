import React, { useState, useEffect, useRef } from 'react';

export default function ProjectDetailModal({ project, isOpen, onClose }) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus inside dialog cleanly
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const gallery = project.gallery && project.gallery.length > 0
    ? project.gallery
    : project.image
      ? [{ src: project.image, alt: project.imageAlt || `${project.title} preview`, caption: project.title }]
      : [];

  const activeMedia = gallery[activeImageIdx] || null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="editorial-project-modal-title"
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#F5F3EC] text-[#141414] rounded-sm shadow-2xl border border-[#D8D4C8] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#D8D4C8] bg-[#EFECE3]">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#C86D51] uppercase">
              PROJECT // {project.number}
            </span>
            {project.status && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#141414] text-white font-mono text-[10px] font-bold tracking-wider uppercase">
                {project.status}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#141414] text-[#141414] hover:text-white border border-[#D8D4C8] flex items-center justify-center font-mono text-xs font-bold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51]"
            aria-label={`Close ${project.title} details modal`}
          >
            ✕
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 bg-white">
          {/* Title & Category */}
          <div className="border-b border-[#E7E4DC] pb-5">
            <span className="font-mono text-xs font-bold tracking-widest text-[#8C887B] uppercase block mb-1">
              {project.category}
            </span>
            <h2
              id="editorial-project-modal-title"
              className="font-serif text-2xl sm:text-3xl font-extrabold text-[#141414] leading-tight"
            >
              {project.title}
            </h2>
            {project.repoNote && (
              <p className="mt-3 px-3 py-2 bg-[#F5F3EC] border border-[#E7E4DC] rounded-sm font-mono text-[11px] text-[#55524B]">
                {project.repoNote}
              </p>
            )}
          </div>

          {/* Verified Visual Showcase (Rendered only when project has genuine media assets) */}
          {activeMedia && (
            <div className="space-y-3">
              <div className="w-full bg-[#202022] border border-[#303034] rounded-sm overflow-hidden flex items-center justify-center">
                <img
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  className="w-full max-h-[340px] object-contain bg-[#202022]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#66645E]">
                  {activeMedia.caption}
                </span>

                {gallery.length > 1 && (
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Project media views">
                    {gallery.map((item, idx) => (
                      <button
                        key={item.caption}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        aria-pressed={activeImageIdx === idx}
                        className={`px-2.5 py-1 rounded-sm font-mono text-[10px] font-bold uppercase border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51] ${
                          activeImageIdx === idx
                            ? 'bg-[#141414] text-white border-[#141414]'
                            : 'bg-[#F5F3EC] text-[#55524B] border-[#D8D4C8] hover:border-[#C86D51]'
                        }`}
                      >
                        VIEW {idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Description & Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#C86D51] uppercase mb-2">
                PROJECT OVERVIEW
              </h3>
              <p className="font-sans text-sm text-[#3E3C36] leading-relaxed">
                {project.description}
              </p>
            </div>

            {project.architecture && (
              <div>
                <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#C86D51] uppercase mb-2">
                  SYSTEM ARCHITECTURE
                </h3>
                <p className="font-sans text-sm text-[#3E3C36] leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}
          </div>

          {/* Implemented Capabilities / Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="pt-4 border-t border-[#E7E4DC]">
              <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#C86D51] uppercase mb-3">
                VERIFIED IMPLEMENTATION DETAILS
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 p-3 bg-[#F5F3EC] border border-[#E7E4DC] rounded-sm font-sans text-xs sm:text-sm text-[#141414]"
                  >
                    <span className="text-[#C86D51] font-mono font-bold mt-0.5" aria-hidden="true">■</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technology Stack */}
          {project.technologies && project.technologies.length > 0 && (
            <div className="pt-4 border-t border-[#E7E4DC]">
              <h3 className="font-mono text-xs font-bold tracking-[0.18em] text-[#C86D51] uppercase mb-3">
                TECHNOLOGY STACK
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-[#F5F3EC] border border-[#D8D4C8] font-mono text-xs font-medium text-[#141414]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Links & Close */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-[#D8D4C8] bg-[#EFECE3]">
          <div className="flex flex-wrap items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141414] hover:bg-[#C86D51] text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51]"
              >
                <span>GITHUB REPOSITORY</span>
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <span className="px-3 py-1.5 rounded-full bg-white border border-[#D8D4C8] font-mono text-[11px] font-semibold text-[#66645E] uppercase">
                PRIVATE / LOCAL REPOSITORY
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C86D51] hover:bg-[#B85D3E] text-white font-mono text-xs font-bold tracking-wider uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141414]"
              >
                <span>{project.liveLabel || 'LIVE DEMO'}</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="font-mono text-xs font-bold text-[#141414] hover:text-[#C86D51] uppercase cursor-pointer px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C86D51] rounded"
          >
            CLOSE ✕
          </button>
        </div>
      </div>
    </div>
  );
}
