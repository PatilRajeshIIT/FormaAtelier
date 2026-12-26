export interface StudioService {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  clientNeed: string;
  conceptualScope: string;
  deliverables: string[];
}

export const SERVICES: StudioService[] = [
  {
    index: '01',
    id: 'residential-architecture',
    title: 'Residential Architecture',
    subtitle: 'Bespoke private homes shaped by climate, proportion, and quiet permanence.',
    clientNeed:
      'Homeowners seeking a cohesive architectural residence tailored to site topography, natural daylight patterns, and long-term daily rituals rather than conventional developer templates.',
    conceptualScope:
      'Encompasses site orientation studies, architectural massing, courtyard and garden integration, envelope materiality, and spatial hierarchy across private and communal living zones.',
    deliverables: [
      'Site orientation & daylight massing concepts',
      'Conceptual floor plans and architectural elevations',
      'Exterior material & tectonic finish palettes',
      'Illustrative spatial models and coordination briefs',
    ],
  },
  {
    index: '02',
    id: 'commercial-architecture',
    title: 'Commercial Architecture',
    subtitle: 'Composed workplaces, galleries, and boutique hospitality environments.',
    clientNeed:
      'Organizations and hospitality founders wanting physical spaces that express brand calm, support acoustic comfort, and elevate guest or team experience through architecture.',
    conceptualScope:
      'Covers arrival choreography, public-to-private circulation, clerestory and daylight planning, acoustic zoning, and tactile spatial identity aligned with operational flow.',
    deliverables: [
      'Programmatic zoning and circulation diagrams',
      'Atrium and facade concept compositions',
      'Acoustic and material specification moodboards',
      'Conceptual spatial presentation packages',
    ],
  },
  {
    index: '03',
    id: 'interior-design',
    title: 'Interior Design',
    subtitle: 'Tactile interior envelopes uniting bespoke millwork, stone, light, and restraint.',
    clientNeed:
      'Property owners looking to unify architectural surfaces, custom joinery, lighting atmosphere, and sculptural furnishings into one tranquil visual language.',
    conceptualScope:
      'Addresses wall and floor finishes, integrated architectural cabinetry, hearth and kitchen monoliths, indirect lighting choreography, and curated furniture proportioning.',
    deliverables: [
      'Interior architecture elevations and millwork concepts',
      'Curated stone, timber, metal, and textile palettes',
      'Custom furniture & lighting placement studies',
      'Room-by-room visual mood and finish schedules',
    ],
  },
  {
    index: '04',
    id: 'space-planning',
    title: 'Space Planning',
    subtitle: 'Disciplined spatial organization that unlocks clarity within any footprint.',
    clientNeed:
      'Clients navigating complex floorplates, awkward proportions, or multi-purpose requirements who need intuitive movement, visual openness, and practical storage balance.',
    conceptualScope:
      'Evaluates sightlines, ergonomic clearances, daylight reach, acoustic buffering, and flexible room adjacencies before committing to surface finishes.',
    deliverables: [
      'Comparative adjacency and flow options',
      'Dimensioned conceptual furniture & zoning plans',
      'Sightline and natural-light reach analyses',
      'Storage integration and circulation optimization',
    ],
  },
  {
    index: '05',
    id: 'conceptual-3d-visualization',
    title: 'Conceptual 3D Visualization',
    subtitle: 'Interactive spatial massing and atmospheric studies before construction begins.',
    clientNeed:
      'Decision-makers who want to experience spatial proportion, material pairings, and shadow behavior intuitively before finalizing design direction.',
    conceptualScope:
      'Combines clean conceptual 3D massing models, exploded layer studies, and calibrated daylight atmosphere previews to clarify architectural intent early.',
    deliverables: [
      'Interactive conceptual massing views',
      'Atmospheric daylight and twilight perspective studies',
      'Material comparison vignettes across key rooms',
      'Presentation-ready visual storytelling boards',
    ],
  },
  {
    index: '06',
    id: 'renovation-consulting',
    title: 'Renovation and Design Consulting',
    subtitle: 'Sensitive architectural recalibration for existing residences and interiors.',
    clientNeed:
      'Owners of existing properties seeking to preserve architectural character while modernizing spatial flow, light quality, and material cohesion.',
    conceptualScope:
      'Focuses on non-destructive spatial evaluation, selective opening concepts, finish renewal strategies, and cohesive design direction prior to licensed technical engineering.',
    deliverables: [
      'Existing-space design audit and opportunity brief',
      'Conceptual transformation layout sketches',
      'Prioritized finish and joinery upgrade roadmap',
      'Design direction guidelines for project teams',
    ],
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  durationNote: string;
  summary: string;
  focusPoints: string[];
  diagramType: 'discovery' | 'concept' | 'spatial' | 'materials' | 'visualization' | 'documentation';
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Discovery and Consultation',
    durationNote: 'Stage One · Alignment',
    summary:
      'Every space begins with careful listening—understanding how light moves across the site, how inhabitants gather and retreat, and which functional priorities anchor daily life.',
    focusPoints: [
      'Lifestyle, brand, and spatial ritual mapping',
      'Site context, climate, and orientation review',
      'Indicative scope, priorities, and brief alignment',
    ],
    diagramType: 'discovery',
  },
  {
    step: '02',
    title: 'Concept Development',
    durationNote: 'Stage Two · Direction',
    summary:
      'Translating abstract aspirations into a singular architectural thesis—establishing structural rhythm, roof datum, courtyard voids, and primary proportional relationships.',
    focusPoints: [
      'Primary architectural massing and silhouette studies',
      'Threshold choreography between interior and landscape',
      'Initial tonal and atmospheric reference framing',
    ],
    diagramType: 'concept',
  },
  {
    step: '03',
    title: 'Spatial Planning',
    durationNote: 'Stage Three · Proportion',
    summary:
      'Refining every room adjacency, sightline, and transition so movement feels effortless and negative space carries calm visual authority.',
    focusPoints: [
      'Detailed room proportioning and circulation flow',
      'Acoustic separation between social and quiet zones',
      'Integrated millwork and concealed utility planning',
    ],
    diagramType: 'spatial',
  },
  {
    step: '04',
    title: 'Material Exploration',
    durationNote: 'Stage Four · Tactility',
    summary:
      'Curating a disciplined palette of natural stones, oiled timbers, lime plasters, and living metals selected for how they catch daylight and develop patina over decades.',
    focusPoints: [
      'Tactile pairing of matte stone, timber, and textiles',
      'Surface sheen calibration under morning and dusk light',
      'Material transition details at floors, thresholds, and joinery',
    ],
    diagramType: 'materials',
  },
  {
    step: '05',
    title: 'Design Visualization',
    durationNote: 'Stage Five · Clarity',
    summary:
      'Bringing the conceptual space into three-dimensional clarity through massing models, section views, and light studies so every nuance can be evaluated with confidence.',
    focusPoints: [
      'Interactive 3D architectural massing and layer inspection',
      'Key perspective vignettes and lighting atmosphere studies',
      'Iterative refinement of proportions and finish balance',
    ],
    diagramType: 'visualization',
  },
  {
    step: '06',
    title: 'Design Documentation',
    durationNote: 'Stage Six · Handoff',
    summary:
      'Compiling coherent conceptual drawings, finish schedules, and design intent packages prepared for handoff to locally licensed engineers, architects of record, and craftspersons.',
    focusPoints: [
      'Structured conceptual plans, elevations, and sections',
      'Material, millwork, and lighting intent schedules',
      'Clear conceptual brief documentation for technical partners',
    ],
    diagramType: 'documentation',
  },
];

export interface JournalArticle {
  slug: string;
  index: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  diagramKey: 'light' | 'materials' | 'balance';
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'designing-spaces-around-natural-light',
    index: '01',
    title: 'Designing Spaces Around Natural Light',
    category: 'Spatial Daylight',
    readTime: '5 min read',
    publishedLabel: 'Editorial Essay · Concept Series',
    excerpt:
      'Why natural illumination is never an afterthought to architectural form—and how aperture placement, shadow depth, and surface reflectance turn sunlight into a quiet spatial material.',
    diagramKey: 'light',
    keyTakeaways: [
      'Treat shadow with the same architectural discipline as direct daylight.',
      'Use deep eaves, courtyards, and clerestories to soften glare rather than relying solely on tinted glass.',
      'Pair matte mineral plasters with natural oak to diffuse harsh beams into warm ambient glow.',
    ],
    sections: [
      {
        heading: 'Light as the First Architectural Material',
        paragraphs: [
          'Before a single stone slab or timber beam is selected, natural light already defines the emotional cadence of a site. Morning illumination arrives cool and crisp from the east, midday sun presses vertically with high intensity, and late afternoon washes interiors in low, amber warmth.',
          'When spaces are shaped strictly around floor area rather than solar trajectory, rooms often swing between uncomfortable glare and flat, shadowed corners. Designing around natural light means calibrating roof overhangs, courtyard proportions, and window reveals so daylight enters with quiet intention.',
        ],
      },
      {
        heading: 'The Quiet Architecture of Shadow',
        paragraphs: [
          'Uniform brightness rarely feels restful. The human eye perceives depth and tranquility through gentle gradients—a sunlit travertine threshold stepping back into a cooler, shaded oak pavilion, or a narrow skylight slot grazing textured lime plaster.',
          'By intentionally framing pools of soft shadow alongside luminous apertures, interiors feel layered and grounded throughout the day without demanding excessive artificial illumination.',
        ],
      },
      {
        heading: 'Calibrating Surface Reflectance',
        paragraphs: [
          'High-gloss surfaces scatter harsh specular glare, whereas honed stone, hand-troweled plaster, and matte oiled wood absorb and soften incoming light. Selecting low-sheen finishes allows daylight to reveal subtle mineral texture and wood grain while keeping visual contrast comfortable.',
        ],
      },
    ],
  },
  {
    slug: 'the-role-of-materials-in-timeless-interiors',
    index: '02',
    title: 'The Role of Materials in Timeless Interiors',
    category: 'Materiality',
    readTime: '6 min read',
    publishedLabel: 'Editorial Essay · Concept Series',
    excerpt:
      'How a restrained vocabulary of honest stone, raw timber, natural flax, and living metals allows architecture to age with grace long after seasonal design trends fade.',
    diagramKey: 'materials',
    keyTakeaways: [
      'Limit primary architectural finishes to three or four harmonious materials per space.',
      'Favor materials that gain character through touch and time, such as honed stone and unlacquered bronze.',
      'Rely on texture and subtle tonal contrast instead of visual ornament.',
    ],
    sections: [
      {
        heading: 'Restraint Over Visual Excess',
        paragraphs: [
          'Short-lived interior trends often rely on novelty—bold patterns, synthetic veneers, or dramatic color contrasts that fatigue the eye within a few years. Timeless interiors operate differently: they narrow the material palette so architecture, proportion, and craft carry the room.',
          'When walls, floors, and cabinetry share a cohesive warm-neutral register—such as vein-cut travertine paired with natural oak and woven linen—attention shifts naturally from decorative novelty toward spatial calm.',
        ],
      },
      {
        heading: 'Designing for Patina Rather Than Perfection',
        paragraphs: [
          'Synthetic gloss coatings look their best on installation day and steadily degrade with every scratch. Natural materials behave in reverse: oiled oak deepens subtly under sunlight, unlacquered brushed brass mellows where hands rest along a stair rail, and honed limestone acquires a soft, lived-in sheen.',
          'Choosing honest materials transforms normal daily use from wear-and-tear into an authentic record of habitation.',
        ],
      },
      {
        heading: 'Tactile Transitions at Human Touchpoints',
        paragraphs: [
          'People experience architecture first with their eyes, and then through touch. Placing warmer, forgiving textures—linen, walnut, brushed bronze—where hands and feet make contact, while reserving stone and concrete for structural enclosure, establishes immediate physical comfort.',
        ],
      },
    ],
  },
  {
    slug: 'balancing-functionality-and-architectural-aesthetics',
    index: '03',
    title: 'Balancing Functionality and Architectural Aesthetics',
    category: 'Spatial Strategy',
    readTime: '5 min read',
    publishedLabel: 'Editorial Essay · Concept Series',
    excerpt:
      'Minimalist architecture only endures when everyday practicality is woven seamlessly into its bones—turning storage, acoustics, and circulation into effortless quietude.',
    diagramKey: 'balance',
    keyTakeaways: [
      'Calm visual minimalism requires more thoughtful functional planning, not less.',
      'Integrate storage into full-height architectural millwork walls to keep primary sightlines unobstructed.',
      'Treat acoustic comfort and clear circulation as foundational aesthetic qualities.',
    ],
    sections: [
      {
        heading: 'The Myth of Impractical Minimalism',
        paragraphs: [
          'Minimalist interiors earn a reputation for fragility only when beauty is pursued by erasing everyday necessities. A living salon without thoughtful storage or a workspace without acoustic dampening quickly loses its composure once inhabited.',
          'Enduring architectural restraint solves practical needs first—concealing utilities, pantries, and equipment inside crisp full-height joinery so rooms remain serene even during busy daily routines.',
        ],
      },
      {
        heading: 'Circulation as Effortless Choreography',
        paragraphs: [
          'Well-resolved floor plans eliminate wasted corridors by giving every passage a visual purpose—framing a courtyard olive tree at the end of a gallery or drawing natural daylight through a stair void.',
          'When movement between kitchen, dining, lounge, and private suites feels intuitive, inhabitants experience spatial generosity even within modest footprints.',
        ],
      },
      {
        heading: 'Acoustics as Invisible Atmosphere',
        paragraphs: [
          'Visual calm collapses instantly in an echoing room. Layering fluted walnut paneling, woven linen drapery, and recessed fabric alcoves alongside stone and concrete planes balances visual crispness with warm acoustic stillness—proving that function and beauty belong to the exact same design decision.',
        ],
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
