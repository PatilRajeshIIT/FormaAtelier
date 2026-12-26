/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout';
import { useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { StudioPage } from './pages/StudioPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProcessPage } from './pages/ProcessPage';
import { JournalPage } from './pages/JournalPage';
import { ContactBriefPage } from './pages/ContactBriefPage';
import { PrivacyPage } from './pages/PrivacyPage';

// Code-split Three.js spatial pavilion and material studio chunk for lean initial bundle performance
const MaterialsPage = lazy(() =>
  import('./pages/MaterialsPage').then((mod) => ({ default: mod.MaterialsPage })),
);

function detectPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [briefPalette,setBriefPalette]=useState<string[]>()
  const { currentPath, route, navigate } = useRouter();
  useEffect(()=>{if(currentPath!=='/contact')setBriefPalette(undefined)},[currentPath])
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => detectPrefersReducedMotion());

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <Layout
        currentPath={currentPath}
        onNavigate={navigate}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={toggleReducedMotion}
      >
        {route.page === 'home' && (
          <HomePage onBrief={names=>{setBriefPalette(names);navigate("/contact")}} onNavigate={navigate} reducedMotion={reducedMotion} />
        )}
        {route.page === 'studio' && <StudioPage onNavigate={navigate} />}
        {route.page === 'projects' && (
          <ProjectsPage onNavigate={navigate} reducedMotion={reducedMotion} />
        )}
        {route.page === 'project-detail' && (
          <ProjectDetailPage
            slug={route.slug}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
          />
        )}
        {route.page === 'services' && <ServicesPage onNavigate={navigate} />}
        {route.page === 'process' && (
          <ProcessPage onNavigate={navigate} reducedMotion={reducedMotion} />
        )}
        {route.page === 'materials' && (
          <Suspense
            fallback={
              <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
                <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
                  Preparing Spatial Studio
                </p>
                <p className="mt-2 font-serif text-3xl text-[#252522]">
                  Loading Material Explorer &amp; 3D Pavilion...
                </p>
              </div>
            }
          >
            <MaterialsPage onNavigate={navigate} reducedMotion={reducedMotion} />
          </Suspense>
        )}
        {route.page === 'journal' && <JournalPage onNavigate={navigate} />}
        {route.page === 'journal-detail' && (
          <JournalPage activeSlug={route.slug} onNavigate={navigate} />
        )}
        {route.page === 'contact' && <ContactBriefPage palette={briefPalette} />}
        {route.page === 'privacy' && <PrivacyPage onNavigate={navigate} />}
        {route.page === 'not-found' && (
          <section className="mx-auto max-w-[1360px] px-5 pb-28 pt-36 sm:px-8 lg:px-12">
            <p className="text-xs font-medium tracking-[0.08em] text-[#6E5841]">
              Route Not Found · 404
            </p>
            <h1 className="mt-3 font-serif text-4xl text-[#252522] sm:text-5xl">
              The requested space does not exist.
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534B]">
              The route you entered is invalid or outside the Forma Atelier concept demonstration.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#252522] px-6 py-3 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Return Home</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex min-h-[44px] items-center border border-[#252522]/25 px-6 py-3 text-sm font-medium text-[#252522] transition-colors hover:bg-[#EDE8DF]"
              >
                <span>Browse Selected Works</span>
              </button>
            </div>
          </section>
        )}
      </Layout>
    </MotionConfig>
  );
}
