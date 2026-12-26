import type { ArchitecturalMaterial } from '../data/materials';

interface MaterialRoomCanvasProps {
  wallMaterial: ArchitecturalMaterial;
  floorMaterial: ArchitecturalMaterial;
  millworkMaterial: ArchitecturalMaterial;
  accentMaterial: ArchitecturalMaterial;
  daylightMode: 'morning' | 'golden' | 'dusk';
}

function MaterialPatternDefs({
  materials,
}: {
  materials: ArchitecturalMaterial[];
}) {
  const unique = Array.from(new Map(materials.map((m) => [m.id, m])).values());

  return (
    <defs>
      {unique.map((m) => {
        const pid = `mat-pat-${m.id}`;
        if (m.texturePattern === 'wood-light' || m.texturePattern === 'wood-dark') {
          return (
            <pattern key={pid} id={pid} width="64" height="16" patternUnits="userSpaceOnUse">
              <rect width="64" height="16" fill={m.baseHex} />
              <line x1="0" y1="3" x2="64" y2="3" stroke={m.secondaryHex} strokeWidth="1.2" opacity="0.7" />
              <line x1="0" y1="9" x2="64" y2="9" stroke={m.veinHex} strokeWidth="0.9" opacity="0.55" />
              <line x1="0" y1="15" x2="64" y2="15" stroke={m.veinHex} strokeWidth="0.6" opacity="0.4" />
            </pattern>
          );
        }
        if (m.texturePattern === 'travertine') {
          return (
            <pattern key={pid} id={pid} width="90" height="28" patternUnits="userSpaceOnUse">
              <rect width="90" height="28" fill={m.baseHex} />
              <path d="M0 7 Q30 4 60 8 T90 7" stroke={m.secondaryHex} strokeWidth="2" fill="none" opacity="0.65" />
              <path d="M0 19 Q35 22 70 17 T90 20" stroke={m.veinHex} strokeWidth="1.2" fill="none" opacity="0.5" />
              <rect x="18" y="12" width="12" height="1.5" fill={m.veinHex} opacity="0.35" />
              <rect x="62" y="23" width="14" height="1.2" fill={m.veinHex} opacity="0.3" />
            </pattern>
          );
        }
        if (m.texturePattern === 'marble') {
          return (
            <pattern key={pid} id={pid} width="120" height="80" patternUnits="userSpaceOnUse">
              <rect width="120" height="80" fill={m.baseHex} />
              <path d="M-10 60 C25 45, 55 20, 130 12" stroke={m.veinHex} strokeWidth="1.4" fill="none" opacity="0.45" />
              <path d="M10 80 C45 55, 80 42, 125 32" stroke={m.secondaryHex} strokeWidth="2.4" fill="none" opacity="0.55" />
            </pattern>
          );
        }
        if (m.texturePattern === 'concrete') {
          return (
            <pattern key={pid} id={pid} width="80" height="40" patternUnits="userSpaceOnUse">
              <rect width="80" height="40" fill={m.baseHex} />
              <line x1="0" y1="39.5" x2="80" y2="39.5" stroke={m.veinHex} strokeWidth="0.9" opacity="0.5" />
              <circle cx="20" cy="20" r="1.4" fill={m.veinHex} opacity="0.45" />
              <circle cx="60" cy="20" r="1.4" fill={m.veinHex} opacity="0.45" />
            </pattern>
          );
        }
        if (m.texturePattern === 'brass') {
          return (
            <linearGradient key={pid} id={pid} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={m.veinHex} />
              <stop offset="48%" stopColor={m.baseHex} />
              <stop offset="100%" stopColor={m.secondaryHex} />
            </linearGradient>
          );
        }
        if (m.texturePattern === 'linen') {
          return (
            <pattern key={pid} id={pid} width="10" height="10" patternUnits="userSpaceOnUse">
              <rect width="10" height="10" fill={m.baseHex} />
              <line x1="0" y1="5" x2="10" y2="5" stroke={m.secondaryHex} strokeWidth="0.7" opacity="0.65" />
              <line x1="5" y1="0" x2="5" y2="10" stroke={m.veinHex} strokeWidth="0.5" opacity="0.4" />
            </pattern>
          );
        }
        return (
          <pattern key={pid} id={pid} width="48" height="24" patternUnits="userSpaceOnUse">
            <rect width="48" height="24" fill={m.baseHex} />
            <rect x="0" y="0" width="24" height="12" fill={m.secondaryHex} opacity="0.32" />
            <rect x="24" y="12" width="24" height="12" fill={m.veinHex} opacity="0.22" />
            <line x1="0" y1="12" x2="48" y2="12" stroke={m.veinHex} strokeWidth="0.6" opacity="0.4" />
          </pattern>
        );
      })}

      {/* Daylight atmospheric overlays */}
      <linearGradient id="sun-morning" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.24" />
        <stop offset="55%" stopColor="#F9F7F2" stopOpacity="0.06" />
        <stop offset="100%" stopColor="#252522" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="sun-golden" x1="0" y1="0" x2="1" y2="0.8">
        <stop offset="0%" stopColor="#F4D3A1" stopOpacity="0.32" />
        <stop offset="52%" stopColor="#E6B97A" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#252522" stopOpacity="0.16" />
      </linearGradient>
      <linearGradient id="sun-dusk" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#5D6B7D" stopOpacity="0.24" />
        <stop offset="55%" stopColor="#8B7257" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#1B1B18" stopOpacity="0.32" />
      </linearGradient>
    </defs>
  );
}

/**
 * Original responsive architectural interior perspective composition
 * that reacts live to selected Wall, Floor, Millwork, and Accent finishes.
 */
export function MaterialRoomCanvas({
  wallMaterial,
  floorMaterial,
  millworkMaterial,
  accentMaterial,
  daylightMode,
}: MaterialRoomCanvasProps) {
  const skyColor =
    daylightMode === 'morning'
      ? '#E9EFF2'
      : daylightMode === 'golden'
        ? '#F2DEC1'
        : '#3E4856';

  const lampGlowOpacity = daylightMode === 'dusk' ? 0.55 : daylightMode === 'golden' ? 0.25 : 0.08;

  return (
    <div className="border border-[#252522]/12 bg-[#F9F7F2] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#57534B]">
        <span className="font-medium text-[#252522]">
          Interactive Interior Composition — Live Surface Response
        </span>
        <span>Conceptual Visualization (Not an Engineering Spec)</span>
      </div>

      <svg
        viewBox="0 0 800 460"
        className="h-auto w-full border border-[#252522]/12"
        role="img"
        aria-label={`Conceptual interior room showing ${wallMaterial.name} walls, ${floorMaterial.name} flooring, ${millworkMaterial.name} joinery, and ${accentMaterial.name} architectural accents`}
      >
        <MaterialPatternDefs
          materials={[wallMaterial, floorMaterial, millworkMaterial, accentMaterial]}
        />

        {/* Ceiling soffit plane */}
        <polygon points="0,0 800,0 675,78 145,78" fill="#EFECE5" stroke="#252522" strokeOpacity="0.15" strokeWidth="1" />

        {/* Left window wall with courtyard view */}
        <polygon
          points="0,0 145,78 145,326 0,460"
          fill={`url(#mat-pat-${wallMaterial.id})`}
          stroke="#252522"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Tall architectural aperture on left wall */}
        <polygon points="24,62 118,104 118,322 24,394" fill={skyColor} stroke="#252522" strokeWidth="1.2" />
        {/* Window bronze mullions */}
        <line x1="71" y1="83" x2="71" y2="358" stroke={`url(#mat-pat-${accentMaterial.id})`} strokeWidth="3.5" />
        <line x1="24" y1="226" x2="118" y2="213" stroke={`url(#mat-pat-${accentMaterial.id})`} strokeWidth="2.5" />

        {/* Back architectural elevation wall */}
        <rect
          x="145"
          y="78"
          width="530"
          height="248"
          fill={`url(#mat-pat-${wallMaterial.id})`}
          stroke="#252522"
          strokeOpacity="0.2"
          strokeWidth="1"
        />

        {/* Right return wall */}
        <polygon
          points="675,78 800,0 800,460 675,326"
          fill={`url(#mat-pat-${wallMaterial.id})`}
          stroke="#252522"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <polygon points="675,78 800,0 800,460 675,326" fill="#252522" fillOpacity="0.08" />

        {/* Floor perspective plane */}
        <polygon
          points="0,460 145,326 675,326 800,460"
          fill={`url(#mat-pat-${floorMaterial.id})`}
          stroke="#252522"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Subtle floor perspective joints */}
        <g stroke="#252522" strokeOpacity="0.14" strokeWidth="0.9">
          <line x1="145" y1="326" x2="0" y2="460" />
          <line x1="278" y1="326" x2="200" y2="460" />
          <line x1="410" y1="326" x2="400" y2="460" />
          <line x1="542" y1="326" x2="600" y2="460" />
          <line x1="675" y1="326" x2="800" y2="460" />
        </g>

        {/* Full-height Architectural Millwork & Alcove Unit (Right Back Wall) */}
        <g>
          <rect
            x="458"
            y="96"
            width="196"
            height="230"
            fill={`url(#mat-pat-${millworkMaterial.id})`}
            stroke="#252522"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          {/* Fluted vertical cabinetry rhythm */}
          {[482, 506, 530, 554, 578, 602, 626].map((x) => (
            <line
              key={x}
              x1={x}
              y1="96"
              x2={x}
              y2="326"
              stroke="#252522"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
          ))}
          {/* Recessed display niche */}
          <rect
            x="484"
            y="150"
            width="144"
            height="68"
            fill="#F9F7F2"
            fillOpacity="0.82"
            stroke="#252522"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <line x1="484" y1="184" x2="628" y2="184" stroke="#252522" strokeOpacity="0.25" strokeWidth="1" />
          {/* Ceramic architectural vessel inside niche */}
          <ellipse cx="536" cy="212" rx="14" ry="5" fill="#A89A86" opacity="0.55" />
          <path d="M525 212 C523 196, 549 196, 547 212 Z" fill="#8B7257" opacity="0.72" />
        </g>

        {/* Sculptural Hearth Monolith (Left-Center Back Wall) */}
        <g>
          <rect
            x="188"
            y="220"
            width="216"
            height="106"
            fill={`url(#mat-pat-${millworkMaterial.id})`}
            stroke="#252522"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />
          {/* Recessed dark firebox */}
          <rect x="242" y="256" width="108" height="70" fill="#252522" />
          {/* Subtle accent brass hearth trim */}
          <rect
            x="239"
            y="253"
            width="114"
            height="3"
            fill={`url(#mat-pat-${accentMaterial.id})`}
          />
          {/* Minimal framed abstract monochrome canvas above hearth */}
          <rect
            x="232"
            y="108"
            width="128"
            height="94"
            fill="#F9F7F2"
            stroke={`url(#mat-pat-${accentMaterial.id})`}
            strokeWidth="3"
          />
          <rect x="248" y="122" width="54" height="66" fill="#EDE8DF" />
          <rect x="292" y="138" width="52" height="44" fill="#A89A86" fillOpacity="0.4" />
        </g>

        {/* Suspended Linear Accent Luminaire */}
        <g>
          <line x1="340" y1="32" x2="340" y2="152" stroke={`url(#mat-pat-${accentMaterial.id})`} strokeWidth="1.5" />
          <line x1="468" y1="32" x2="468" y2="152" stroke={`url(#mat-pat-${accentMaterial.id})`} strokeWidth="1.5" />
          <rect
            x="306"
            y="150"
            width="196"
            height="6"
            rx="1"
            fill={`url(#mat-pat-${accentMaterial.id})`}
            stroke="#252522"
            strokeOpacity="0.28"
            strokeWidth="0.6"
          />
          {/* Soft architectural light halo */}
          <ellipse
            cx="404"
            cy="168"
            rx="125"
            ry="28"
            fill="#F4D3A1"
            fillOpacity={lampGlowOpacity}
          />
        </g>

        {/* Foreground Sculptural Low Sofa & Monolithic Plinth Coffee Table */}
        <g>
          {/* Accent / Linen Sofa */}
          <rect
            x="176"
            y="346"
            width="228"
            height="54"
            rx="8"
            fill={`url(#mat-pat-${accentMaterial.id})`}
            stroke="#252522"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
          <rect
            x="188"
            y="372"
            width="204"
            height="28"
            rx="3"
            fill="#F9F7F2"
            fillOpacity="0.35"
          />
          {/* Plinth coffee table */}
          <polygon
            points="430,390 572,390 592,414 410,414"
            fill={`url(#mat-pat-${wallMaterial.id})`}
            stroke="#252522"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <rect
            x="456"
            y="414"
            width="92"
            height="20"
            fill={`url(#mat-pat-${millworkMaterial.id})`}
            stroke="#252522"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </g>

        {/* Diagonal natural sunlight cast from left window across floor */}
        <polygon
          points="24,394 118,322 396,356 260,460"
          fill="#FFF7E6"
          fillOpacity={daylightMode === 'dusk' ? 0.04 : daylightMode === 'golden' ? 0.22 : 0.16}
        />

        {/* Global lighting atmosphere overlay */}
        <rect
          x="0"
          y="0"
          width="800"
          height="460"
          fill={`url(#sun-${daylightMode})`}
          pointerEvents="none"
        />
      </svg>

      {/* Active Material Assignment Readout */}
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#252522]/12 pt-4 sm:grid-cols-4">
        {[
          { role: 'Primary Walls', mat: wallMaterial },
          { role: 'Floor Plane', mat: floorMaterial },
          { role: 'Joinery & Hearth', mat: millworkMaterial },
          { role: 'Metal & Textile', mat: accentMaterial },
        ].map((item) => (
          <div key={item.role} className="flex items-center gap-2.5">
            <span
              className="h-5 w-5 shrink-0 border border-[#252522]/20"
              style={{ backgroundColor: item.mat.baseHex }}
            />
            <div className="min-w-0">
              <p className="text-[11px] text-[#57534B]">{item.role}</p>
              <p className="truncate text-xs font-medium text-[#252522]">{item.mat.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
