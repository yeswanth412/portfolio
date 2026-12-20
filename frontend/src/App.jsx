import React, { useState, useEffect } from 'react';
import HeroEditorial from './components/Editorial/HeroEditorial';
import AboutEducation from './components/Editorial/AboutEducation';
import SelectedProjects from './components/Editorial/SelectedProjects';
import SkillsExpertise from './components/Editorial/SkillsExpertise';
import WhatIveBuilt from './components/Editorial/WhatIveBuilt';
import ContactFooter from './components/Editorial/ContactFooter';
import ResumeModal from './components/Editorial/ResumeModal';
import ContactCard from './pages/ContactCard';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname.replace(/\/+$/, '');
      return p === '' ? '/' : p;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname.replace(/\/+$/, '');
      setCurrentPath(p === '' ? '/' : p);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      const p = path.replace(/\/+$/, '');
      setCurrentPath(p === '' ? '/' : p);
      window.scrollTo(0, 0);
    }
  };

  if (currentPath === '/contact-card') {
    return <ContactCard onNavigateHome={() => navigateTo('/')} />;
  }

  return (
    <div className="w-full min-h-screen bg-[#F5F3EC] text-[#141414] font-sans selection:bg-[#C86D51] selection:text-white antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#141414] focus:text-white focus:font-mono focus:text-xs focus:font-bold focus:rounded-sm"
      >
        SKIP TO MAIN CONTENT
      </a>

      {/* 1. Hero Section matching Pinterest editorial poster & Python Developer identity */}
      <HeroEditorial onOpenResume={() => setIsResumeOpen(true)} />

      <main id="main-content">
        {/* 2. 01 // About, Training & Formal Academic Credential */}
        <AboutEducation />

        {/* 3. 02 // Selected Projects */}
        <SelectedProjects />

        {/* 4. 03 // Skills & Expertise (toolkit, editorial quote, circular capability badges) */}
        <SkillsExpertise />

        {/* 5. 04 // What I've Built */}
        <WhatIveBuilt />
      </main>

      {/* 6. 05 // Contact Footer ("LET'S BUILD SOMETHING GREAT" + Form + QR + Resume trigger) */}
      <ContactFooter onOpenResume={() => setIsResumeOpen(true)} />

      {/* 7. Interactive Resume Modal with current photo & official document preview */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
