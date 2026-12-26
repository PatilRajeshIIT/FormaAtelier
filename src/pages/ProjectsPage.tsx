import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { useMemo, useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../config/brand';
import {
  filterProjects,
  PROJECT_FILTER_CATEGORIES,
  type ProjectFilterCategory,
} from '../data/projects';
import { buildHref } from '../lib/router';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { ProjectLightbox } from '../components/ProjectLightbox';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

export function ProjectsPage({ onNavigate, reducedMotion }: ProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectFilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleProjects = useMemo(() => filterProjects(activeCategory), [activeCategory]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="book Projects">
      {/* Header & Interactive Category Filter Controls */}
      <Mast src={covers[1]} title="Selected works" label="The collection" summary="Six concept studies in architecture and interior design."/><section className="filters"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
  <span className="caps">{visibleProjects.length} of 6 studies</span>{/* Real Interactive Filter Bar */}
          <Tabs className="collection-tabs" aria-label="Filter projects by architectural category" value={activeCategory}
           onChange={(_,value)=>{setActiveCategory(value);setLightboxIndex(null)}}
           variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile>
           {PROJECT_FILTER_CATEGORIES.map(category=><Tab key={category} value={category} label={category}/>)}
          </Tabs>
        </div>
      </section>

      {/* Responsive Editorial Project Gallery */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
            <AnimatePresence key={reducedMotion ? activeCategory : "gallery"} mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  layout={!reducedMotion}
                  initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -12 }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex flex-col border-b border-[#efdebf]/12 pb-10"
                >
                  <div className="relative overflow-hidden">
                    <a
                      href={buildHref(`/projects/${project.slug}`)}
                      onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                      className="block"
                    >
                      <ArchitecturalImage
                        src={project.coverImage}
                        alt={project.coverAlt}
                        aspectClassName="aspect-[4/3]"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        fallbackTitle={project.name}
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Preview ${project.name} full screen`}
                      className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center bg-[#393228]/85 text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#c3bfb6] tabular-nums">
                    <div>
                      <span>{project.index}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>
                    <span>{project.fictionalSpecification.illustrativeFootprint.split(' (')[0]}</span>
                  </div>

                  <a
                    href={buildHref(`/projects/${project.slug}`)}
                    onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                    className="mt-2 font-serif text-3xl text-[#f6eee1] transition-colors group-hover:text-[#e6c393]"
                  >
                    {project.name}
                  </a>

                  <p className="mt-3 text-sm leading-relaxed text-[#c3bfb6]">
                    {project.conceptSummary}
                  </p>

                  {/* Clean unboxed material metadata */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#e6c393]">
                    {project.materials.map((mat, matIdx) => (
                      <span key={mat}>
                        {mat}
                        {matIdx < project.materials.length - 1 && (
                          <span className="ml-2 text-[#A89A86]" aria-hidden="true">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-2">
                    <a
                      href={buildHref(`/projects/${project.slug}`)}
                      onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#f6eee1] underline decoration-[#8B7257] underline-offset-4 transition-colors hover:text-[#e6c393]"
                    >
                      <span>Open Project Monograph</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-medium text-[#c3bfb6] hover:text-[#f6eee1]"
                    >
                      Quick Lightbox
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <ProjectLightbox
        projects={visibleProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onOpenProject={(slug) => onNavigate(`/projects/${slug}`)}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
