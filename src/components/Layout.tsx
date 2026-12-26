import {BrandLinks} from './BrandLinks'
import {ScrollChoreography} from './ScrollChoreography'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import {EndScene} from './Chapters'
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND, FULL_NAV_ITEMS, PRIMARY_NAV_ITEMS } from '../config/brand';
import { buildHref } from '../lib/router';
import { FormaMonogram } from './FormaMonogram';

interface LayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  children: React.ReactNode;
}

export function Layout({
  currentPath,
  onNavigate,
  reducedMotion,
  onToggleReducedMotion,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isHomeTop = !scrolled;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#101312] text-[#f7f0e6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#252522] focus:px-4 focus:py-2 focus:text-sm focus:text-[#F9F7F2]"
      >
        Skip to main content
      </a>

      {/* Strict 3-Zone Top Bar Contract */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          isHomeTop
            ? 'bg-gradient-to-b from-[#252522]/70 to-transparent text-[#F9F7F2]'
            : 'border-b border-[#252522]/10 bg-[#101312]/95 text-[#F9F7F2] backdrop-blur-lg'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[74px] lg:px-12">
          {/* Zone 1: Single-line brand mark */}
          <a
            href={buildHref('/')}
            onClick={(e) => handleNavClick(e, '/')}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap"
          >
            <FormaMonogram className="h-6 w-6 shrink-0" />
            <span className="font-serif text-xl font-medium tracking-[0.06em] whitespace-nowrap">
              Forma Atelier
            </span>
          </a>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active =
                currentPath === item.path ||
                (item.path === '/projects' && currentPath.startsWith('/projects/')) ||
                (item.path === '/journal' && currentPath.startsWith('/journal/'));

              return (
                <a
                  key={item.path}
                  href={buildHref(item.path)}
                  onClick={(e) => handleNavClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isHomeTop
                      ? active
                        ? 'text-[#F9F7F2]'
                        : 'text-[#F9F7F2]/82 hover:text-[#F9F7F2]'
                      : active
                        ? 'text-[#eac696]'
                        : 'text-[#dfd8cd] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute inset-x-0 -bottom-0.5 h-px ${
                        isHomeTop ? 'bg-[#F9F7F2]' : 'bg-[#8B7257]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (plus mobile menu trigger on small screens) */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={buildHref('/contact')}
              onClick={(e) => handleNavClick(e, '/contact')}
              className={`hidden whitespace-nowrap shrink-0 px-5 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors lg:inline-flex lg:items-center ${
                isHomeTop
                  ? 'border border-[#F9F7F2]/60 bg-[#252522]/35 text-[#F9F7F2] hover:bg-[#F9F7F2] hover:text-[#252522]'
                  : 'bg-[#eac696] text-[#161817] hover:bg-white'
              }`}
            >
              Plan Your Space
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 bg-[#252522]/60 lg:hidden"
            onClick={() => {
              setMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#111413] overflow-y-auto px-6 py-5 text-[#f9f2e7]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#252522]/12 pb-4">
                  <div className="flex items-center gap-2.5">
                    <FormaMonogram className="h-6 w-6" />
                    <span className="font-serif text-xl tracking-[0.05em]">Forma Atelier</span>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      menuButtonRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center text-[#f9f2e7]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Full site navigation" className="mt-6 flex flex-col">
                  {FULL_NAV_ITEMS.map((item) => {
                    const active = currentPath === item.path;
                    return (
                      <a
                        key={item.path}
                        href={buildHref(item.path)}
                        onClick={(e) => handleNavClick(e, item.path)}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[44px] items-center justify-between border-b border-[#252522]/8 py-3 font-serif text-2xl transition-colors ${
                          active ? 'text-[#ecc58f]' : 'text-[#f9f2e7] hover:text-[#ecc58f]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="font-sans text-xs text-[#ecc58f]">Active</span>}
                      </a>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-[#252522]/12 pt-5">
                <button
                  type="button"
                  onClick={onToggleReducedMotion}
                  aria-pressed={reducedMotion}
                  className="flex min-h-[44px] w-full items-center justify-between border border-[#252522]/15 bg-[#393228]/70 px-4 py-2 text-xs font-medium text-[#f9f2e7]"
                >
                  <span>Reduced Motion Mode</span>
                  <span>{reducedMotion ? 'Enabled' : 'Standard'}</span>
                </button>
                <p className="text-xs leading-relaxed text-[#c3bfb6]">
                  {BRAND.disclosureShort} {BRAND.disclosureAttribution}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <ScrollChoreography page={currentPath} reduced={reducedMotion}/>
      <main key={currentPath} id="main-content" className="flex-1">
        {children}
      </main>

      {currentPath!=='/contact' && currentPath!=='/privacy' && <EndScene/>}
      <footer className="border-t border-[#252522]/12 bg-[#252522] text-[#EDE8DF]">
        <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[#F9F7F2]">
                <FormaMonogram className="h-7 w-7" />
                <span className="font-serif text-2xl tracking-[0.06em]">Forma Atelier</span>
              </div>
              <p className="mt-4 max-w-md font-serif text-xl italic text-[#EDE8DF]/90">
                {BRAND.tagline}
              </p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#EDE8DF]/75">
                {BRAND.disclosureFull}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <div>
                <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#A89A86]">
                  Portfolio
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={buildHref('/')}
                      onClick={(e) => handleNavClick(e, '/')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/projects')}
                      onClick={(e) => handleNavClick(e, '/projects')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Projects
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/materials')}
                      onClick={(e) => handleNavClick(e, '/materials')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Materials &amp; Finishes
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/studio')}
                      onClick={(e) => handleNavClick(e, '/studio')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Studio
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#A89A86]">
                  Practice
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={buildHref('/services')}
                      onClick={(e) => handleNavClick(e, '/services')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/process')}
                      onClick={(e) => handleNavClick(e, '/process')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Design Process
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/journal')}
                      onClick={(e) => handleNavClick(e, '/journal')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Journal
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildHref('/contact')}
                      onClick={(e) => handleNavClick(e, '/contact')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Consultation Brief
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#A89A86]">
                  Accessibility &amp; Notice
                </h2>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href={buildHref('/privacy')}
                      onClick={(e) => handleNavClick(e, '/privacy')}
                      className="text-[#EDE8DF]/85 transition-colors hover:text-[#F9F7F2]"
                    >
                      Privacy &amp; Disclosure
                    </a>
                  </li>
                  <li>
                    <FormControlLabel sx={{margin:0,gap:1,'& .MuiTypography-root':{fontSize:13}}} label="Reduce motion" control={<Switch size="small" checked={reducedMotion} onChange={onToggleReducedMotion}/>}/>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {currentPath!=='/contact' && <div className="agency-strip">
            <div><span className="caps">Website enquiries</span><h2>NOETILUX AI</h2></div>
            <BrandLinks/>
          </div>}
          <div className="mt-14 flex flex-col gap-3 border-t border-[#EDE8DF]/15 pt-8 text-xs text-[#EDE8DF]/72 sm:flex-row sm:items-center sm:justify-between">
            <p>{BRAND.disclosureShort}</p>
            <p>{BRAND.disclosureAttribution}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
