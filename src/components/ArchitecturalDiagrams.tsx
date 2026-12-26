import { motion } from 'motion/react';
import type { ArchitecturalProject } from '../data/projects';

interface PlateProps {
  project: ArchitecturalProject;
  variant: 'elevation' | 'section';
  reducedMotion?: boolean;
}

export function ProjectArchitecturalPlate({ project, variant, reducedMotion = false }: PlateProps) {
  const lineTransition = reducedMotion
    ? { duration: 0 }
    : { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#F9F7F2] p-6 sm:p-8 border border-[#252522]/12">
      <div className="flex items-baseline justify-between gap-4 border-b border-[#252522]/12 pb-3 text-xs text-[#57534B]">
        <span className="font-medium text-[#252522]">
          {project.index} · {project.name}
        </span>
        <span className="tabular-nums">
          {variant === 'elevation' ? 'Conceptual Elevation Study' : 'Conceptual Daylight Section'}
        </span>
      </div>

      <svg
        viewBox="0 0 640 320"
        className="my-4 h-auto w-full"
        role="img"
        aria-label={`${project.name} ${variant} conceptual architectural drawing`}
      >
        {/* Architectural grid hairlines */}
        <g stroke="#A89A86" strokeOpacity="0.28" strokeWidth="0.75">
          {[64, 160, 256, 352, 448, 544].map((x) => (
            <line key={`vx-${x}`} x1={x} y1={24} x2={x} y2={288} strokeDasharray="3 4" />
          ))}
          {[72, 144, 216, 264].map((y) => (
            <line key={`hy-${y}`} x1={28} y1={y} x2={612} y2={y} strokeDasharray="2 5" />
          ))}
        </g>

        {/* Ground datum */}
        <motion.line
          x1="28"
          y1="264"
          x2="612"
          y2="264"
          stroke="#252522"
          strokeWidth="1.5"
          initial={{ pathLength: reducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={lineTransition}
        />

        {variant === 'elevation' ? (
          <g>
            {/* Cantilevered roof canopy */}
            <motion.rect
              x="76"
              y="92"
              width="476"
              height="18"
              fill="#EDE8DF"
              stroke="#252522"
              strokeWidth="1.4"
              initial={{ opacity: reducedMotion ? 1 : 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={lineTransition}
            />
            {/* Primary stone shear wall */}
            <rect x="116" y="110" width="128" height="154" fill="#EDE8DF" stroke="#252522" strokeWidth="1.2" />
            {/* Bronze glazing mullions */}
            <g stroke="#8B7257" strokeWidth="1.1">
              <rect x="244" y="110" width="212" height="154" fill="#F9F7F2" />
              <line x1="297" y1="110" x2="297" y2="264" />
              <line x1="350" y1="110" x2="350" y2="264" />
              <line x1="403" y1="110" x2="403" y2="264" />
            </g>
            {/* Secondary wing / colonnade */}
            <rect x="456" y="128" width="76" height="136" fill="#EDE8DF" stroke="#252522" strokeWidth="1.2" />
            {/* Reflecting plinth */}
            <rect x="76" y="264" width="476" height="14" fill="#A89A86" fillOpacity="0.24" stroke="#252522" strokeWidth="1" />
            {/* Dimension lines */}
            <g stroke="#57534B" strokeWidth="0.8" fill="#57534B" fontSize="10">
              <line x1="76" y1="62" x2="552" y2="62" />
              <line x1="76" y1="56" x2="76" y2="68" />
              <line x1="552" y1="56" x2="552" y2="68" />
              <text x="314" y="54" textAnchor="middle">
                Primary Horizontal Datum · Conceptual Proportion 1 : 3.4
              </text>
            </g>
          </g>
        ) : (
          <g>
            {/* Section enclosure */}
            <motion.path
              d="M92 264 V120 H448 V92 H548 V264"
              fill="#EDE8DF"
              fillOpacity="0.45"
              stroke="#252522"
              strokeWidth="1.5"
              initial={{ pathLength: reducedMotion ? 1 : 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={lineTransition}
            />
            {/* Clerestory & courtyard daylight rays */}
            <g stroke="#8B7257" strokeWidth="1.1" strokeDasharray="5 4">
              <line x1="580" y1="36" x2="310" y2="264" />
              <line x1="540" y1="26" x2="210" y2="264" />
              <line x1="470" y1="32" x2="420" y2="264" />
            </g>
            {/* Sun azimuth symbol */}
            <circle cx="566" cy="40" r="10" fill="none" stroke="#8B7257" strokeWidth="1.2" />
            <circle cx="566" cy="40" r="3" fill="#8B7257" />
            {/* Interior datum levels */}
            <line x1="160" y1="196" x2="412" y2="196" stroke="#252522" strokeWidth="1" strokeDasharray="3 3" />
            <text x="270" y="186" textAnchor="middle" fill="#57534B" fontSize="10">
              Diffused Daylight Wash &amp; Cross-Ventilation Path
            </text>
            <text x="515" y="138" textAnchor="middle" fill="#57534B" fontSize="10">
              Solar Eave
            </text>
          </g>
        )}
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#252522]/12 pt-3 text-xs text-[#57534B]">
        <span>{project.fictionalSpecification.daylightOrientation}</span>
        <span>Illustrative Study — Not for Construction</span>
      </div>
    </div>
  );
}

interface SpatialDiagramProps {
  project: ArchitecturalProject;
}

export function ProjectSpatialDiagram({ project }: SpatialDiagramProps) {
  const toneFill: Record<string, string> = {
    primary: '#EDE8DF',
    water: '#DCE1DF',
    courtyard: '#E4DFD4',
    private: '#F4F0E8',
  };

  return (
    <div className="border border-[#252522]/12 bg-[#F9F7F2] p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl text-[#252522]">{project.spatialDiagram.title}</h3>
          <p className="mt-1 text-xs text-[#57534B]">{project.spatialDiagram.subtitle}</p>
        </div>
        <span className="text-xs text-[#57534B] tabular-nums">North ↑ · Conceptual Massing</span>
      </div>

      <svg
        viewBox="0 0 100 100"
        className="h-auto w-full max-h-[340px]"
        role="img"
        aria-label={`Conceptual spatial zoning diagram for ${project.name}`}
      >
        {/* Outer property datum */}
        <rect x="4" y="4" width="92" height="92" fill="none" stroke="#252522" strokeOpacity="0.18" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
        {/* Architectural axis */}
        <line x1="50" y1="2" x2="50" y2="98" stroke="#A89A86" strokeOpacity="0.3" strokeWidth="0.3" />
        <line x1="2" y1="50" x2="98" y2="50" stroke="#A89A86" strokeOpacity="0.3" strokeWidth="0.3" />

        {project.spatialDiagram.zones.map((zone) => (
          <g key={zone.code}>
            <rect
              x={zone.x}
              y={zone.y}
              width={zone.w}
              height={zone.h}
              fill={toneFill[zone.tone]}
              stroke="#252522"
              strokeWidth="0.55"
            />
            <text
              x={zone.x + 2.4}
              y={zone.y + 5.2}
              fontSize="2.8"
              fill="#8B7257"
              fontWeight="600"
            >
              {zone.code}
            </text>
            <text
              x={zone.x + zone.w / 2}
              y={zone.y + zone.h / 2 + 0.5}
              textAnchor="middle"
              fontSize="3.1"
              fill="#252522"
              fontWeight="500"
            >
              {zone.label}
            </text>
            <text
              x={zone.x + zone.w / 2}
              y={zone.y + zone.h / 2 + 4.8}
              textAnchor="middle"
              fontSize="2.6"
              fill="#57534B"
            >
              {zone.ratio}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#252522]/12 pt-5 sm:grid-cols-4">
        {project.spatialDiagram.zones.map((zone) => (
          <div key={zone.code} className="text-xs">
            <div className="text-[#8B7257] tabular-nums">{zone.code} · {zone.ratio}</div>
            <div className="mt-0.5 font-medium text-[#252522]">{zone.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function JournalDiagram({ type }: { type: 'light' | 'materials' | 'balance' }) {
  return (
    <div className="border border-[#252522]/12 bg-[#EDE8DF]/55 p-6">
      <svg
        viewBox="0 0 420 200"
        className="h-auto w-full"
        role="img"
        aria-label={`Architectural study diagram illustrating ${type}`}
      >
        {type === 'light' && (
          <g>
            <line x1="24" y1="168" x2="396" y2="168" stroke="#252522" strokeWidth="1.2" />
            <rect x="64" y="68" width="210" height="14" fill="#EDE8DF" stroke="#252522" strokeWidth="1.1" />
            <line x1="112" y1="82" x2="112" y2="168" stroke="#252522" strokeWidth="1.1" />
            <line x1="254" y1="82" x2="254" y2="168" stroke="#252522" strokeWidth="0.9" strokeDasharray="3 3" />
            <path d="M352 34 L180 168 M334 26 L128 168 M366 48 L242 168" stroke="#8B7257" strokeWidth="1.1" strokeDasharray="4 4" />
            <circle cx="354" cy="34" r="9" fill="none" stroke="#8B7257" strokeWidth="1.2" />
            <text x="184" y="188" textAnchor="middle" fontSize="9.5" fill="#57534B">
              Deep Overhang · Filtered Afternoon Daylight Gradient
            </text>
          </g>
        )}
        {type === 'materials' && (
          <g>
            <rect x="44" y="34" width="96" height="122" fill="#DDD3C2" stroke="#252522" strokeWidth="1" />
            <rect x="116" y="52" width="102" height="114" fill="#C5A984" stroke="#252522" strokeWidth="1" />
            <rect x="196" y="40" width="94" height="120" fill="#634734" stroke="#252522" strokeWidth="1" />
            <rect x="272" y="62" width="96" height="104" fill="#8B7257" stroke="#252522" strokeWidth="1" />
            <text x="210" y="188" textAnchor="middle" fontSize="9.5" fill="#57534B">
              Layered Tactile Progression · Stone · Oak · Walnut · Bronze
            </text>
          </g>
        )}
        {type === 'balance' && (
          <g>
            <rect x="48" y="36" width="324" height="126" fill="#F9F7F2" stroke="#252522" strokeWidth="1.1" />
            <rect x="48" y="36" width="92" height="126" fill="#EDE8DF" stroke="#252522" strokeWidth="1" />
            <line x1="140" y1="99" x2="372" y2="99" stroke="#8B7257" strokeWidth="1" strokeDasharray="4 3" />
            <circle cx="256" cy="99" r="34" fill="none" stroke="#252522" strokeWidth="1" />
            <text x="94" y="102" textAnchor="middle" fontSize="9" fill="#252522">Utility Spine</text>
            <text x="256" y="102" textAnchor="middle" fontSize="9" fill="#252522">Calm Living Void</text>
            <text x="210" y="188" textAnchor="middle" fontSize="9.5" fill="#57534B">
              Concealed Storage Spine Preserving Primary Sightlines
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
