import {Mast,essays,model,stone,covers} from '../components/Chapters'
import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { BRAND } from '../config/brand';
import { PROCESS_STAGES, type ProcessStage } from '../data/studioContent';
import { buildHref } from '../lib/router';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
  reducedMotion: boolean;
}

function ProcessIllustration({
  type,
  reducedMotion,
}: {
  type: ProcessStage['diagramType'];
  reducedMotion: boolean;
}) {
  const draw = reducedMotion ? { duration: 0 } : { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <svg
      viewBox="0 0 260 140"
      className="h-auto w-full border border-[#efdebf]/12 bg-[#1b1e1d] p-3"
      role="img"
      aria-label={`Architectural line illustration for ${type} design stage`}
    >
      {type === 'discovery' && (
        <g stroke="#252522" strokeWidth="1.2" fill="none">
          <circle cx="130" cy="70" r="46" strokeOpacity="0.25" strokeDasharray="3 4" />
          <motion.circle
            cx="130"
            cy="70"
            r="26"
            stroke="#8B7257"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={draw}
          />
          <line x1="56" y1="70" x2="204" y2="70" strokeOpacity="0.45" />
          <line x1="130" y1="18" x2="130" y2="122" strokeOpacity="0.45" />
          <circle cx="130" cy="70" r="3" fill="#252522" />
        </g>
      )}
      {type === 'concept' && (
        <g stroke="#252522" strokeWidth="1.2" fill="none">
          <line x1="28" y1="108" x2="232" y2="108" />
          <motion.path
            d="M48 108 V62 H164 V44 H212 V108"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={draw}
          />
          <rect x="66" y="42" width="114" height="10" fill="#EDE8DF" stroke="#8B7257" />
        </g>
      )}
      {type === 'spatial' && (
        <g stroke="#252522" strokeWidth="1.2" fill="none">
          <rect x="44" y="24" width="172" height="92" />
          <motion.path
            d="M114 24 V116 M44 74 H178 M178 24 V92"
            stroke="#8B7257"
            initial={{ pathLength: reducedMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={draw}
          />
          <rect x="52" y="32" width="54" height="34" fill="#EDE8DF" stroke="none" />
        </g>
      )}
      {type === 'materials' && (
        <g stroke="#252522" strokeWidth="1.1">
          <rect x="44" y="30" width="44" height="80" fill="#DDD3C2" />
          <rect x="94" y="38" width="44" height="72" fill="#C5A984" />
          <rect x="144" y="26" width="44" height="84" fill="#634734" />
          <rect x="194" y="44" width="24" height="66" fill="#8B7257" />
        </g>
      )}
      {type === 'visualization' && (
        <g stroke="#252522" strokeWidth="1.2" fill="none">
          <motion.polygon
            points="130,22 206,56 130,90 54,56"
            fill="#EDE8DF"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={draw}
          />
          <polygon points="130,52 206,86 130,120 54,86" stroke="#8B7257" strokeDasharray="3 3" />
          <line x1="130" y1="22" x2="130" y2="120" strokeOpacity="0.3" />
        </g>
      )}
      {type === 'documentation' && (
        <g stroke="#252522" strokeWidth="1.1" fill="none">
          <rect x="56" y="22" width="148" height="96" fill="#F9F7F2" />
          <line x1="74" y1="44" x2="186" y2="44" stroke="#8B7257" />
          <line x1="74" y1="62" x2="156" y2="62" strokeOpacity="0.6" />
          <line x1="74" y1="78" x2="178" y2="78" strokeOpacity="0.6" />
          <rect x="74" y="92" width="52" height="14" fill="#EDE8DF" />
          <rect x="136" y="92" width="50" height="14" stroke="#8B7257" />
        </g>
      )}
    </svg>
  );
}

export function ProcessPage({ onNavigate, reducedMotion }: ProcessPageProps) {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="book Process">
      {/* Header */}
      <Mast src={covers[0]} title="Design process" label="Six stages" summary="Follow a project from the first conversation to a set of drawings."/>

      {/* Scroll-Driven Animated Architectural Timeline */}
      <section className="py-16 lg:py-24">
        <div ref={timelineRef} className="relative mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Vertical scroll progress axis (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-12 top-8 hidden w-px bg-[#393228]/12 lg:block"
          >
            <motion.div
              style={{ scaleY: reducedMotion ? 1 : lineScaleY }}
              className="h-full w-full origin-top bg-[#8B7257]"
            />
          </div>

          <div className="space-y-12 lg:pl-14">
            {PROCESS_STAGES.map((stage) => (
              <motion.article
                key={stage.step}
                initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-8 border-t border-[#efdebf]/14 pt-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-4xl text-[#8B7257] tabular-nums">
                      {stage.step}
                    </span>
                    <span className="text-xs text-[#c3bfb6]">{stage.durationNote}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-3xl text-[#f6eee1]">{stage.title}</h2>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-sm leading-[1.75] text-[#c3bfb6]">{stage.summary}</p>
                  <ul className="mt-5 space-y-2 text-xs text-[#f6eee1]">
                    {stage.focusPoints.map((pt) => (
                      <li key={pt}>— {pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-4">
                  <ProcessIllustration type={stage.diagramType} reducedMotion={reducedMotion} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#efdebf]/12 bg-[#282a27]/45 py-16">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <h2 className="font-serif text-3xl text-[#f6eee1]">
              Try Stage One with our Consultation Brief Studio.
            </h2>
            <p className="mt-2 text-sm text-[#c3bfb6]">
              Organize typology, space priorities, and material preferences locally in-browser.
            </p>
          </div>
          <a
            href={buildHref('/contact')}
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#393228] px-6 py-3 text-sm font-medium text-[#F9F7F2] whitespace-nowrap transition-colors hover:bg-[#6E5841]"
          >
            <span>Open Consultation Brief</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
