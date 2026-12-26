import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ArchitecturalProject } from '../data/projects';

interface ProjectLightboxProps {
  projects: ArchitecturalProject[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onOpenProject: (slug: string) => void;
  reducedMotion: boolean;
}

export function ProjectLightbox({
  projects,
  activeIndex,
  onClose,
  onChangeIndex,
  onOpenProject,
  reducedMotion,
}: ProjectLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < projects.length;
  const activeProject = isOpen ? projects[activeIndex] : null;

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      closeBtnRef.current?.focus();
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % projects.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + projects.length) % projects.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, projects.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && activeProject && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen preview of ${activeProject.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#1A1A18]/96 p-4 text-[#F9F7F2] sm:p-8"
          onClick={onClose}
        >
          {/* Top bar */}
          <div
            className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs text-[#EDE8DF]/80 tabular-nums">
              <span>{activeProject.index} / {String(projects.length).padStart(2, '0')}</span>
              <span aria-hidden="true">·</span>
              <span>{activeProject.categoryLabel}</span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox preview"
              className="inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] transition-colors hover:bg-[#F9F7F2] hover:text-[#252522]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Center image */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-[1160px] flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + projects.length) % projects.length)}
              aria-label="Previous project"
              className="mr-3 hidden h-12 w-12 shrink-0 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] transition-colors hover:bg-[#F9F7F2] hover:text-[#252522] sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex max-h-[70vh] w-full flex-col items-center justify-center overflow-hidden">
              <img
                src={activeProject.coverImage}
                alt={activeProject.coverAlt}
                referrerPolicy="no-referrer"
                className="max-h-[66vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % projects.length)}
              aria-label="Next project"
              className="ml-3 hidden h-12 w-12 shrink-0 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] transition-colors hover:bg-[#F9F7F2] hover:text-[#252522] sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom caption & controls */}
          <div
            className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 border-t border-[#F9F7F2]/15 pt-4 sm:flex-row sm:items-end sm:justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2 className="font-serif text-2xl text-[#F9F7F2] sm:text-3xl">
                {activeProject.name}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-[#EDE8DF]/75">
                {activeProject.conceptSummary}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + projects.length) % projects.length)}
                aria-label="Previous project"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] sm:hidden"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % projects.length)}
                aria-label="Next project"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#F9F7F2]/25 text-[#F9F7F2] sm:hidden"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenProject(activeProject.slug);
                }}
                className="whitespace-nowrap bg-[#F9F7F2] px-5 py-3 text-xs font-medium tracking-[0.04em] text-[#252522] transition-colors hover:bg-[#EDE8DF]"
              >
                View Project Study
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
