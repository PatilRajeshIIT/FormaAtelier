import {Mast,essays,model,stone,covers} from '../components/Chapters'
import {RoomTour} from '../components/Edition';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import { BRAND } from '../config/brand';
import { getProjectBySlug, PROJECTS, type ArchitecturalProject } from '../data/projects';
import { buildHref } from '../lib/router';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import {
  ProjectArchitecturalPlate,
  ProjectSpatialDiagram,
} from '../components/ArchitecturalDiagrams';
import { ProjectLightbox } from '../components/ProjectLightbox';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

export function ProjectDetailPage({
  slug,
  onNavigate,
  reducedMotion,
}: ProjectDetailPageProps) {
  const project = getProjectBySlug(slug);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1360px] px-5 pb-24 pt-36 sm:px-8 lg:px-12">
        <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">Project Not Found</p>
        <h1 className="mt-3 font-serif text-4xl text-[#f6eee1]">
          This architectural study could not be located.
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('/projects')}
          className="mt-8 inline-flex min-h-[44px] items-center gap-2 bg-[#393228] px-6 py-3 text-sm font-medium text-[#F9F7F2]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Selected Works</span>
        </button>
      </div>
    );
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const relatedProjects = project.relatedSlugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is ArchitecturalProject => Boolean(p));

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="book detail">
      {/* Breadcrumb & Monograph Title */}
      <Mast src={project.coverImage} title={project.name} label={project.filterCategory+' / Concept '+ project.index} summary={project.conceptSummary}>
      <div className="backlinks"><a href="#/projects">← All projects</a><button onClick={()=>setLightboxOpen(true)}><Maximize2 size={15}/> Full screen</button></div>
      </Mast><section className="spec"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
      {/* Illustrative Fictional Specifications Strip */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#efdebf]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-xs text-[#e6c393]">Concept area</p>
              <p className="mt-1 text-sm font-medium text-[#f6eee1] tabular-nums">
                {project.fictionalSpecification.illustrativeFootprint.split(' (')[0]}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#e6c393]">Conceptual Structural System</p>
              <p className="mt-1 text-sm font-medium text-[#f6eee1]">
                {project.fictionalSpecification.structuralSystem}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#e6c393]">Daylight Strategy</p>
              <p className="mt-1 text-sm font-medium text-[#f6eee1]">
                {project.fictionalSpecification.daylightOrientation}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#e6c393]">Typology</p>
              <p className="mt-1 text-sm font-medium text-[#f6eee1]">
                {project.fictionalSpecification.conceptualTypology}
              </p>
            </div>
          </div>
        </div>
      </section>
      {project.id==='fa-01' && <RoomTour/>}

      {/* Architectural Design Narrative, Inspiration & Material Palette */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="narrative space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                  01. Design Philosophy
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#f6eee1]">
                  {['Around the water','Following the slope','A room in two heights','At the water’s edge','The shared atrium','Rooms in ivory'][Number(project.index)-1]}
                </h2>
                <p className="mt-4 text-base leading-[1.8] text-[#c3bfb6]">
                  {project.designPhilosophy}
                </p>
              </div>

              <div className="border-t border-[#efdebf]/12 pt-8">
                <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                  02. Architectural Inspiration
                </p>
                <p className="mt-3 text-base leading-[1.8] text-[#c3bfb6]">
                  {project.architecturalInspiration}
                </p>
              </div>
            </div>

            {/* Material Palette Sidebar */}
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="window"><img src={stone} loading="lazy" alt="Studio samples of stone, timber and brass"/></div><div className="border border-[#efdebf]/12 bg-[#282a27]/45 p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                  Material Palette
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#f6eee1]">
                  Finishes
                </h3>
                <div className="mt-6 space-y-4">
                  {project.materialHexSwatches.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="flex items-center justify-between gap-4 border-b border-[#efdebf]/10 pb-3 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="h-8 w-8 shrink-0 border border-[#efdebf]/15"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="text-sm font-medium text-[#f6eee1]">{swatch.name}</span>
                      </div>
                      <span className="text-xs text-[#c3bfb6] tabular-nums">{swatch.hex}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={buildHref('/materials')}
                  onClick={(e) => handleLink(e, '/materials')}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#f6eee1] underline decoration-[#8B7257] underline-offset-4 hover:text-[#e6c393]"
                >
                  <span>Test Materials in Interactive Studio</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Challenges & Proposed Solutions */}
      <section className="border-y border-[#efdebf]/12 bg-[#282a27]/45 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                03. Conceptual Design Challenges
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#f6eee1]">Site &amp; Program Constraints</h2>
              <ul className="mt-6 space-y-4">
                {project.challenges.map((item, i) => (
                  <li key={item} className="flex gap-4 border-t border-[#efdebf]/10 pt-4 text-sm leading-relaxed text-[#c3bfb6]">
                    <span className="font-medium text-[#e6c393] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                04. Proposed Architectural Solutions
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#f6eee1]">Spatial Resolution</h2>
              <ul className="mt-6 space-y-4">
                {project.solutions.map((item, i) => (
                  <li key={item} className="flex gap-4 border-t border-[#efdebf]/10 pt-4 text-sm leading-relaxed text-[#c3bfb6]">
                    <span className="font-medium text-[#e6c393] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Drawings Gallery & Conceptual Spatial Diagram */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
              05. Architectural Plates &amp; Spatial Diagram
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#f6eee1] sm:text-4xl">
              Elevations, daylight section, and zoning study.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <ProjectArchitecturalPlate
              project={project}
              variant="elevation"
              reducedMotion={reducedMotion}
            />
            <ProjectArchitecturalPlate
              project={project}
              variant="section"
              reducedMotion={reducedMotion}
            />
          </div>

          <div className="mt-8">
            <ProjectSpatialDiagram project={project} />
          </div>
        </div>
      </section>

      {/* Key Design Decisions */}
      <section className="border-t border-[#efdebf]/12 bg-[#282a27]/40 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
            06. Key Architectural Decisions
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {project.designDecisions.map((decision, idx) => (
              <div key={decision.title} className="border-t border-[#efdebf]/18 pt-5">
                <span className="text-xs text-[#e6c393] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-2 font-serif text-2xl text-[#f6eee1]">{decision.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c3bfb6]">{decision.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects & Prev/Next Monograph Navigation */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Related Studies */}
          <div>
            <h2 className="font-serif text-3xl text-[#f6eee1]">Related Studies</h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProjects.map((rel) => (
                <a
                  key={rel.slug}
                  href={buildHref(`/projects/${rel.slug}`)}
                  onClick={(e) => handleLink(e, `/projects/${rel.slug}`)}
                  className="group block border border-[#efdebf]/12 bg-[#1b1e1d] p-5 transition-colors hover:border-[#8B7257]"
                >
                  <ArchitecturalImage
                    src={rel.coverImage}
                    alt={rel.coverAlt}
                    aspectClassName="aspect-[16/10]"
                    imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={rel.name}
                  />
                  <div className="mt-4 text-xs text-[#c3bfb6] tabular-nums">
                    {rel.index} · {rel.categoryLabel}
                  </div>
                  <h3 className="mt-1 font-serif text-2xl text-[#f6eee1] group-hover:text-[#e6c393]">
                    {rel.name}
                  </h3>
                </a>
              ))}
            </div>
          </div>

          {/* Previous / Next Navigation */}
          <div className="mt-14 grid grid-cols-1 gap-4 border-t border-[#efdebf]/12 pt-8 sm:grid-cols-2">
            <a
              href={buildHref(`/projects/${prevProject.slug}`)}
              onClick={(e) => handleLink(e, `/projects/${prevProject.slug}`)}
              className="group flex items-center gap-3 py-2 text-left"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#8B7257] transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-xs text-[#c3bfb6]">Previous Study</p>
                <p className="font-serif text-xl text-[#f6eee1] group-hover:text-[#e6c393]">
                  {prevProject.name}
                </p>
              </div>
            </a>

            <a
              href={buildHref(`/projects/${nextProject.slug}`)}
              onClick={(e) => handleLink(e, `/projects/${nextProject.slug}`)}
              className="group flex items-center justify-end gap-3 py-2 text-right"
            >
              <div>
                <p className="text-xs text-[#c3bfb6]">Next Study</p>
                <p className="font-serif text-xl text-[#f6eee1] group-hover:text-[#e6c393]">
                  {nextProject.name}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#8B7257] transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      <ProjectLightbox
        projects={PROJECTS}
        activeIndex={lightboxOpen ? currentIdx : null}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={(nextIdx) => {
          const target = PROJECTS[nextIdx];
          if (target) onNavigate(`/projects/${target.slug}`);
        }}
        onOpenProject={(targetSlug) => onNavigate(`/projects/${targetSlug}`)}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
