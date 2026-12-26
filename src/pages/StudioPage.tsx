import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { ArrowRight } from 'lucide-react';
import { BRAND } from '../config/brand';
import { buildHref } from '../lib/router';
import { FormaMonogram } from '../components/FormaMonogram';
import { ArchitecturalImage } from '../components/ArchitecturalImage';
import { PROJECTS } from '../data/projects';

interface StudioPageProps {
  onNavigate: (path: string) => void;
}

const STUDIO_PRINCIPLES = [
  {
    index: '01',
    title: 'Proportion Before Ornament',
    body: 'Every room begins with disciplined height-to-width ratios, structural datums, and clear circulation. When architectural geometry is resolved, surfaces require minimal decoration.',
  },
  {
    index: '02',
    title: 'Daylight Choreography',
    body: 'Overhangs, courtyards, clerestories, and louvered thresholds shape solar intensity across seasons—turning shifting natural light and soft shadow into living interior atmosphere.',
  },
  {
    index: '03',
    title: 'Honest Material Patina',
    body: 'We favor vein-cut travertine, board-formed concrete, oiled European oak, dark walnut, unbleached linen, and unlacquered bronze that deepen gracefully with touch and time.',
  },
  {
    index: '04',
    title: 'Human Stillness',
    body: 'Acoustic calm, tactile ergonomics, and integrated concealed storage work invisibly beneath serene surfaces so residential and commercial spaces support daily ritual without visual friction.',
  },
];

export function StudioPage({ onNavigate }: StudioPageProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="book Studio">
      {/* Studio Editorial Header */}
      <Mast src={model} title="Forma Atelier" label="The studio" summary="We study how a room feels at different hours, from the first line on a plan to the last pool of evening light."/>

      {/* Monogram & Visual Ethos Split */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between border border-[#efdebf]/12 bg-[#282a27]/55 p-8 sm:p-10 lg:col-span-5">
              <div>
                <FormaMonogram className="h-16 w-16 text-[#f6eee1]" strokeWidth={1.3} />
                <h2 className="mt-8 font-serif text-3xl text-[#f6eee1]">
                  Drawing the mark
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#c3bfb6]">
                  The geometric FA emblem is derived directly from architectural floor-plan drafting—combining
                  an enclosing perimeter wall, a threshold opening, a cantilevered lintel, and a warm brushed
                  bronze datum tie.
                </p>
              </div>

              <div className="mt-10 border-t border-[#efdebf]/12 pt-6">
                <p className="text-xs font-medium text-[#f6eee1]">Studio palette</p>
                <div className="mt-4 grid grid-cols-5 gap-2">
                  {[
                    { name: 'Linen', hex: '#F9F7F2' },
                    { name: 'Ivory', hex: '#EDE8DF' },
                    { name: 'Taupe', hex: '#A89A86' },
                    { name: 'Bronze', hex: '#8B7257' },
                    { name: 'Charcoal', hex: '#252522' },
                  ].map((swatch) => (
                    <div key={swatch.name}>
                      <div
                        className="h-10 w-full border border-[#efdebf]/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <p className="mt-1.5 text-[11px] text-[#c3bfb6]">{swatch.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ArchitecturalImage
                src={PROJECTS[5].coverImage}
                alt={PROJECTS[5].coverAlt}
                aspectClassName="h-full min-h-[340px]"
                imgClassName="h-full w-full object-cover"
                fallbackTitle="The Ivory Residence — Living Salon Study"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Architectural Pillars */}
      <section className="border-y border-[#efdebf]/12 bg-[#282a27]/40 py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
              Studio Tenets
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#f6eee1] sm:text-4xl">
              Four disciplines guiding every spatial study.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div
                key={principle.index}
                className="border-t border-[#efdebf]/18 pt-6"
              >
                <span className="text-xs font-medium text-[#e6c393] tabular-nums">
                  {principle.index}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-[#f6eee1]">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#c3bfb6]">{principle.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Concept Demonstration Statement */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border border-[#efdebf]/12 bg-[#1b1e1d] p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.08em] text-[#e6c393]">
                Behind the concept
              </p>
              <h2 className="mt-2 font-serif text-3xl">A digital studio by <i>NOETILUX AI</i></h2>
              <p className="mt-4 text-sm leading-relaxed text-[#c3bfb6]">
              Forma Atelier is a fictional practice. Its six projects, material library and interactive pavilion demonstrate how an architecture studio could present its work online.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={buildHref('/projects')}
                onClick={(e) => handleLink(e, '/projects')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#393228] px-5 py-2.5 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#6E5841]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildHref('/contact')}
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex min-h-[44px] items-center border border-[#efdebf]/25 px-5 py-2.5 text-sm font-medium text-[#f6eee1] transition-colors hover:bg-[#282a27]"
              >
                <span>Contact NOETILUX AI</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
