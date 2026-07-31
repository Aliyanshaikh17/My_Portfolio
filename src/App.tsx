import React, { useState, lazy, Suspense } from 'react';
import { AnimatePresence } from 'motion/react';
import { CustomCursor } from './components/CustomCursor';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PageSkeleton, SectionSkeleton } from './components/SkeletonLoader';
import { SmoothScroll } from './components/SmoothScroll';
import { PageKey } from './types';

// Extensive Lazy Loading for all sections & modals for high performance
const About = lazy(() => import('./components/About').then((m) => ({ default: m.About })));
const Experience = lazy(() => import('./components/Experience').then((m) => ({ default: m.Experience })));
const Skills = lazy(() => import('./components/Skills').then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import('./components/Projects').then((m) => ({ default: m.Projects })));
const Services = lazy(() => import('./components/Services').then((m) => ({ default: m.Services })));
const Education = lazy(() => import('./components/Education').then((m) => ({ default: m.Education })));
const Contact = lazy(() => import('./components/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/Footer').then((m) => ({ default: m.Footer })));

const ResumeModal = lazy(() => import('./components/ResumeModal').then((m) => ({ default: m.ResumeModal })));
const HireMeModal = lazy(() => import('./components/HireMeModal').then((m) => ({ default: m.HireMeModal })));
const TerminalPlayground = lazy(() => import('./components/TerminalPlayground').then((m) => ({ default: m.TerminalPlayground })));

// Lazy loaded heavy components & dedicated pages
const GithubStats = lazy(() => import('./components/GithubStats').then((m) => ({ default: m.GithubStats })));
const ExperiencePage = lazy(() => import('./components/pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage })));
const ProjectsPage = lazy(() => import('./components/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage })));
const SkillsPage = lazy(() => import('./components/pages/SkillsPage').then((m) => ({ default: m.SkillsPage })));
const ServicesPage = lazy(() => import('./components/pages/ServicesPage').then((m) => ({ default: m.ServicesPage })));
const AboutPage = lazy(() => import('./components/pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const EducationPage = lazy(() => import('./components/pages/EducationPage').then((m) => ({ default: m.EducationPage })));
const ContactPage = lazy(() => import('./components/pages/ContactPage').then((m) => ({ default: m.ContactPage })));

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<PageKey>('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isHireMeOpen, setIsHireMeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const handleNavigatePage = (page: PageKey) => {
    setCurrentPage(page);
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#080808] text-white min-h-screen relative font-outfit selection:bg-[#D90429] selection:text-white">
      {/* Lenis Smooth Momentum Scrolling Engine */}
      <SmoothScroll />

      {/* Custom Follower Cursor */}
      <CustomCursor />

      {/* Boot Loading Animation Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          {/* Top Sticky Glass Header Navigation */}
          <Navbar
            currentPage={currentPage}
            onNavigatePage={handleNavigatePage}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenHireMe={() => setIsHireMeOpen(true)}
            onOpenTerminal={() => setIsTerminalOpen(true)}
          />

          {/* Main Content Router View */}
          <main className="pt-16">
            {currentPage === 'home' && (
              <>
                {/* 1. Hero Section (Eagerly Loaded for First Contentful Paint) */}
                <Hero
                  onOpenResume={() => setIsResumeOpen(true)}
                  onOpenHireMe={() => setIsHireMeOpen(true)}
                />

                {/* Lazy Loaded Sections with Skeleton Fallbacks */}
                <Suspense fallback={<SectionSkeleton />}>
                  <About onNavigatePage={handleNavigatePage} />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <Experience onNavigatePage={handleNavigatePage} />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <Skills onNavigatePage={handleNavigatePage} />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <Projects onNavigatePage={handleNavigatePage} />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <Services onNavigatePage={handleNavigatePage} />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <Education />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <GithubStats />
                </Suspense>

                <Suspense fallback={<SectionSkeleton />}>
                  <Contact onOpenResume={() => setIsResumeOpen(true)} />
                </Suspense>
              </>
            )}

            <Suspense fallback={<PageSkeleton />}>
              {currentPage === 'about' && (
                <AboutPage
                  onNavigateHome={() => handleNavigatePage('home')}
                  onOpenHireMe={() => setIsHireMeOpen(true)}
                  onOpenResume={() => setIsResumeOpen(true)}
                />
              )}

              {currentPage === 'experience' && (
                <ExperiencePage
                  onNavigateHome={() => handleNavigatePage('home')}
                  onOpenHireMe={() => setIsHireMeOpen(true)}
                />
              )}

              {currentPage === 'skills' && (
                <SkillsPage
                  onNavigateHome={() => handleNavigatePage('home')}
                />
              )}

              {currentPage === 'projects' && (
                <ProjectsPage
                  onNavigateHome={() => handleNavigatePage('home')}
                  onOpenHireMe={() => setIsHireMeOpen(true)}
                />
              )}

              {currentPage === 'services' && (
                <ServicesPage
                  onNavigateHome={() => handleNavigatePage('home')}
                  onOpenHireMe={() => setIsHireMeOpen(true)}
                />
              )}

              {currentPage === 'education' && (
                <EducationPage
                  onNavigateHome={() => handleNavigatePage('home')}
                />
              )}

              {currentPage === 'contact' && (
                <ContactPage
                  onNavigateHome={() => handleNavigatePage('home')}
                />
              )}
            </Suspense>
          </main>

          {/* Footer */}
          <Suspense fallback={<SectionSkeleton />}>
            <Footer onNavigatePage={handleNavigatePage} onOpenTerminal={() => setIsTerminalOpen(true)} />
          </Suspense>

          {/* Overlays & Modals (Lazy Loaded on Demand) */}
          <Suspense fallback={null}>
            {isResumeOpen && (
              <ResumeModal
                isOpen={isResumeOpen}
                onClose={() => setIsResumeOpen(false)}
              />
            )}

            {isHireMeOpen && (
              <HireMeModal
                isOpen={isHireMeOpen}
                onClose={() => setIsHireMeOpen(false)}
              />
            )}

            {isTerminalOpen && (
              <TerminalPlayground
                isOpen={isTerminalOpen}
                onClose={() => setIsTerminalOpen(false)}
              />
            )}
          </Suspense>
        </>
      )}
    </div>
  );
}
