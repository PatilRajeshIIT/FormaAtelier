export type ProjectFilterCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Hospitality'
  | 'Interior Design';

export interface ProjectSpatialZone {
  code: string;
  label: string;
  ratio: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: 'primary' | 'water' | 'courtyard' | 'private';
}

export interface ProjectGalleryPlate {
  id: string;
  type: 'photo' | 'elevation' | 'section';
  title: string;
  caption: string;
  image?: string;
  alt: string;
}

export interface ArchitecturalProject {
  id: string;
  slug: string;
  index: string;
  name: string;
  categoryLabel: string;
  filterCategory: Exclude<ProjectFilterCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectFilterCategory, 'All'>[];
  conceptSummary: string;
  designPhilosophy: string;
  architecturalInspiration: string;
  fictionalSpecification: {
    illustrativeFootprint: string;
    structuralSystem: string;
    daylightOrientation: string;
    conceptualTypology: string;
  };
  materials: string[];
  materialHexSwatches: { name: string; hex: string }[];
  challenges: string[];
  solutions: string[];
  designDecisions: { title: string; detail: string }[];
  coverImage: string;
  coverAlt: string;
  gallery: ProjectGalleryPlate[];
  spatialDiagram: {
    title: string;
    subtitle: string;
    zones: ProjectSpatialZone[];
  };
  relatedSlugs: string[];
}

export const PROJECT_FILTER_CATEGORIES: readonly ProjectFilterCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Hospitality',
  'Interior Design',
] as const;

export const PROJECTS: ArchitecturalProject[] = [
  {
    id: 'fa-01',
    slug: 'the-courtyard-residence',
    index: '01',
    name: 'The Courtyard Residence',
    categoryLabel: 'Contemporary Residential Architecture',
    filterCategory: 'Residential',
    conceptSummary:
      'A single-datum horizontal pavilion organized around a quiet reflective water court, dissolving thresholds between honed stone interiors and shaded garden walks.',
    designPhilosophy:
      'Rather than asserting mass against the landscape, The Courtyard Residence frames emptiness as its primary room. Deep oak-lined overhangs temper midday glare while drawing low afternoon light across honed travertine planes.',
    architecturalInspiration:
      'Informed by classical Mediterranean cloisters and mid-century pavilion proportioning, the concept balances monolithic permanence with effortless cross-ventilation and acoustic stillness.',
    fictionalSpecification: {
      illustrativeFootprint: '4,850 sq ft (Fictional Concept Spec)',
      structuralSystem: 'Cantilevered architectural concrete & travertine shear walls',
      daylightOrientation: 'South-East courtyard aperture with 2.4m solar eaves',
      conceptualTypology: 'Single-level courtyard residence study',
    },
    materials: ['Travertine', 'Exposed Concrete', 'Natural Oak', 'Brushed Brass'],
    materialHexSwatches: [
      { name: 'Honed Travertine', hex: '#D8CEBE' },
      { name: 'Board Concrete', hex: '#B4AEA4' },
      { name: 'Natural Oak', hex: '#B7966F' },
      { name: 'Brushed Bronze', hex: '#8B7257' },
    ],
    challenges: [
      'Delivering deep privacy along perimeter edges without creating an enclosed or fortress-like atmosphere.',
      'Controlling harsh late-afternoon western solar gain across expansive full-height glazing.',
      'Maintaining visual serenity while accommodating multi-generational living zones.',
    ],
    solutions: [
      'Oriented all primary living volumes inward toward a central shallow reflecting basin and specimen olive court.',
      'Engineered deep cantilevered roof canopies lined in warm oak soffits to provide passive seasonal shading.',
      'Separated private sleeping suites along a quiet stone gallery wing buffered by acoustic masonry walls.',
    ],
    designDecisions: [
      {
        title: 'Thermal Mass & Shadow Choreography',
        detail:
          'Thick travertine-clad shear walls store ambient coolness overnight while recessed bronze glazing channels let sunlight trace the passage of hours along interior floors.',
      },
      {
        title: 'Continuous Floor-to-Terrace Datum',
        detail:
          'Flush threshold tracks align interior stone paving directly with exterior courtyard slabs, visually doubling the perceived living pavilion.',
      },
      {
        title: 'Acoustic Water Threshold',
        detail:
          'A shallow dark-stone reflecting court cools prevailing breezes and introduces subtle reflective luminance onto timber ceiling planes.',
      },
    ],
    coverImage: '/src/assets/images/courtyard_residence_hero_1797014456751.webp',
    coverAlt:
      'The Courtyard Residence — cantilevered honed travertine pavilion framing a shallow reflecting pool and courtyard olive tree at golden hour.',
    gallery: [
      {
        id: 'cr-1',
        type: 'photo',
        title: 'Courtyard Pavilion at Golden Hour',
        caption: 'Primary reflecting court, honed travertine canopy, and oak soffit overhang (illustrative concept render).',
        image: '/src/assets/images/courtyard_residence_hero_1797014456751.webp',
        alt: 'Cantilevered travertine courtyard pavilion overlooking a calm reflecting pool.',
      },
      {
        id: 'cr-2',
        type: 'elevation',
        title: 'South Courtyard Elevation Study',
        caption: 'Conceptual architectural drawing demonstrating horizontal roof datum and bronze glazing rhythm.',
        alt: 'Architectural elevation diagram of The Courtyard Residence.',
      },
      {
        id: 'cr-3',
        type: 'section',
        title: 'Passive Shading & Light Section',
        caption: 'Illustrative solar angle diagram showing summer overhang cut-off and winter courtyard penetration.',
        alt: 'Architectural section showing daylight and shading geometry.',
      },
    ],
    spatialDiagram: {
      title: 'Conceptual Courtyard Plan Study',
      subtitle: 'Illustrative zoning diagram — not for construction',
      zones: [
        { code: '01', label: 'Living Pavilion', ratio: '34%', x: 10, y: 12, w: 46, h: 32, tone: 'primary' },
        { code: '02', label: 'Reflecting Basin', ratio: '22%', x: 16, y: 48, w: 40, h: 30, tone: 'water' },
        { code: '03', label: 'Olive Court', ratio: '14%', x: 58, y: 48, w: 30, h: 30, tone: 'courtyard' },
        { code: '04', label: 'Private Suite Wing', ratio: '30%', x: 60, y: 12, w: 28, h: 32, tone: 'private' },
      ],
    },
    relatedSlugs: ['terra-house', 'the-ivory-residence'],
  },
  {
    id: 'fa-02',
    slug: 'terra-house',
    index: '02',
    name: 'Terra House',
    categoryLabel: 'Sustainable Luxury Villa',
    filterCategory: 'Residential',
    conceptSummary:
      'A stepped hillside residence sculpted from stratified rammed earth, dry-laid limestone, and slatted timber pergolas that anchor gracefully into coastal scrubland.',
    designPhilosophy:
      'Terra House explores low-impact permanence—allowing earth-toned strata, deep loggias, and indigenous plantings to weather naturally into the hillside contour.',
    architecturalInspiration:
      'Drawn from dry-stone agricultural terraces and passive vernacular dwellings where mass, orientation, and dappled shade regulate comfort before mechanical systems intervene.',
    fictionalSpecification: {
      illustrativeFootprint: '5,400 sq ft (Fictional Concept Spec)',
      structuralSystem: 'Compacted earth shear volumes & cantilevered concrete decks',
      daylightOrientation: 'Dual-aspect horizon exposure with timber brise-soleil',
      conceptualTypology: 'Two-level terraced hillside villa concept',
    },
    materials: ['Natural Stone', 'Exposed Concrete', 'Natural Oak', 'Linen'],
    materialHexSwatches: [
      { name: 'Rammed Earth', hex: '#A98E6F' },
      { name: 'Dry Limestone', hex: '#D4C9B6' },
      { name: 'Weathered Concrete', hex: '#B9B3A8' },
      { name: 'Cedar Slats', hex: '#8F6A48' },
    ],
    challenges: [
      'Integrating a generous multi-level residence along a sloped site without excessive excavation.',
      'Creating comfortable outdoor dining terraces exposed to bright coastal sun and breezes.',
      'Softening the transition between crisp concrete planes and wild native vegetation.',
    ],
    solutions: [
      'Stepped the building mass across two natural contours so upper terraces overlook coastal horizons while lower living spaces hug the garden.',
      'Introduced a rhythmic slatted timber pergola filtering direct overhead light into animated linear shadows.',
      'Framed the perimeter with drought-tolerant native grasses and dry-laid stone retaining walls.',
    ],
    designDecisions: [
      {
        title: 'Stratified Earth Thermal Envelope',
        detail:
          'Conceptual thick earth walls soften interior acoustics and provide natural tactile warmth without synthetic wall coatings.',
      },
      {
        title: 'Filtered Timber Threshold',
        detail:
          'A cantilevered louvered pergola extends the dining room outdoors, turning shifting daylight into an architectural ceiling.',
      },
      {
        title: 'Stepped Horizon Sightlines',
        detail:
          'Upper-level sleeping suites pull back from the lower edge to create planted roof margins and unobstructed sea views.',
      },
    ],
    coverImage: '/src/assets/images/terra_house_villa_1797014456869.webp',
    coverAlt:
      'Terra House — terraced rammed-earth and limestone hillside villa with timber pergola overlooking indigenous grasses and coastal horizon.',
    gallery: [
      {
        id: 'th-1',
        type: 'photo',
        title: 'Hillside Terrace & Timber Pergola',
        caption: 'Rammed-earth volumes, limestone masonry, and shaded outdoor dining terrace (illustrative concept render).',
        image: '/src/assets/images/terra_house_villa_1797014456869.webp',
        alt: 'Sustainable hillside villa with rammed earth walls and timber pergola.',
      },
      {
        id: 'th-2',
        type: 'elevation',
        title: 'Contour Section & Terrace Massing',
        caption: 'Conceptual longitudinal study illustrating how stacked slabs follow natural hillside topography.',
        alt: 'Architectural elevation diagram of Terra House.',
      },
      {
        id: 'th-3',
        type: 'section',
        title: 'Cross-Ventilation & Solar Louver Study',
        caption: 'Illustrative passive airflow and slatted pergola shade geometry.',
        alt: 'Passive ventilation architectural diagram.',
      },
    ],
    spatialDiagram: {
      title: 'Stepped Hillside Zoning Study',
      subtitle: 'Illustrative conceptual massing — not for construction',
      zones: [
        { code: '01', label: 'Upper Horizon Suites', ratio: '28%', x: 48, y: 12, w: 42, h: 28, tone: 'private' },
        { code: '02', label: 'Shaded Dining Pergola', ratio: '24%', x: 14, y: 44, w: 46, h: 32, tone: 'courtyard' },
        { code: '03', label: 'Lap Basin Terrace', ratio: '18%', x: 14, y: 16, w: 30, h: 24, tone: 'water' },
        { code: '04', label: 'Earth Salon & Kitchen', ratio: '30%', x: 64, y: 44, w: 26, h: 32, tone: 'primary' },
      ],
    },
    relatedSlugs: ['the-courtyard-residence', 'stillwater-retreat'],
  },
  {
    id: 'fa-03',
    slug: 'the-urban-loft',
    index: '03',
    name: 'The Urban Loft',
    categoryLabel: 'Modern Interior Design',
    filterCategory: 'Interior Design',
    secondaryCategories: ['Residential'],
    conceptSummary:
      'A double-height urban volume recalibrated with monolithic natural oak millwork, pale lime plaster, and sculptural travertine furnishings that temper industrial scale.',
    designPhilosophy:
      'Adaptive interior architecture succeeds when structural honesty meets domestic calm. Raw concrete columns remain legible while full-height oak joinery absorbs storage and acoustic warmth.',
    architecturalInspiration:
      'Rooted in gallery-inspired European loft conversions where disciplined negative space lets tall vertical daylight and tactile joinery define the room.',
    fictionalSpecification: {
      illustrativeFootprint: '2,650 sq ft (Fictional Concept Spec)',
      structuralSystem: 'Existing concrete frame with inserted mezzanine & oak cabinetry',
      daylightOrientation: 'Double-height perimeter fenestration with sheer linen diffusion',
      conceptualTypology: 'Duplex urban interior architecture study',
    },
    materials: ['Natural Oak', 'Exposed Concrete', 'Linen', 'Brushed Brass'],
    materialHexSwatches: [
      { name: 'Rift-Cut Oak', hex: '#C6A982' },
      { name: 'Pale Concrete', hex: '#CCC7BD' },
      { name: 'Woven Linen', hex: '#EDE8DF' },
      { name: 'Linear Brass', hex: '#9E825B' },
    ],
    challenges: [
      'Preventing a cavernous double-height concrete shell from feeling acoustically hollow or cold.',
      'Concealing extensive urban storage and mechanical infrastructure without crowding the open plan.',
      'Connecting the upper mezzanine visually to the living salon without blocking vertical daylight.',
    ],
    solutions: [
      'Designed a continuous 5.4-meter natural oak millwork wall integrating shelving, pantry, and acoustic lining.',
      'Inserted a minimal blackened-steel and oak stair paired with frameless glass mezzanine balustrades.',
      'Anchored the seating area with a low-profile linen sofa, monolithic travertine plinth table, and slender brass linear pendant.',
    ],
    designDecisions: [
      {
        title: 'Architectural Millwork Spine',
        detail:
          'A unified oak elevation runs the full length of the loft, turning utilitarian cabinetry into calm spatial architecture.',
      },
      {
        title: 'Calibrated Scale Transitions',
        detail:
          'A suspended linear brushed brass luminaire establishes an intimate human datum within the double-height void.',
      },
      {
        title: 'Softened Daylight Diffusion',
        detail:
          'Full-height woven linen drapery tempers crisp urban window glare into a gentle, gallery-like wash.',
      },
    ],
    coverImage: '/src/assets/images/urban_loft_interior_1797014458388.webp',
    coverAlt:
      'The Urban Loft — serene double-height interior with pale concrete columns, full-height natural oak millwork, linen sofa, and travertine table.',
    gallery: [
      {
        id: 'ul-1',
        type: 'photo',
        title: 'Double-Height Living Salon & Oak Spine',
        caption: 'Concrete structural columns balanced by rift-cut oak cabinetry and sculpted travertine (illustrative concept render).',
        image: '/src/assets/images/urban_loft_interior_1797014458388.webp',
        alt: 'Modern urban loft interior with double height ceiling and oak millwork.',
      },
      {
        id: 'ul-2',
        type: 'elevation',
        title: 'Full-Height Millwork Elevation',
        caption: 'Proportional cabinetry grid illustrating concealed storage and display alcoves.',
        alt: 'Architectural millwork elevation drawing.',
      },
      {
        id: 'ul-3',
        type: 'section',
        title: 'Mezzanine Volume & Light Section',
        caption: 'Vertical sightline study connecting lower lounge and upper studio loft.',
        alt: 'Section diagram of double-height urban loft.',
      },
    ],
    spatialDiagram: {
      title: 'Duplex Interior Organization Study',
      subtitle: 'Illustrative interior layout — not for construction',
      zones: [
        { code: '01', label: 'Double-Height Salon', ratio: '38%', x: 10, y: 14, w: 48, h: 42, tone: 'primary' },
        { code: '02', label: 'Oak Millwork Spine', ratio: '18%', x: 62, y: 14, w: 28, h: 64, tone: 'courtyard' },
        { code: '03', label: 'Dining & Stair Void', ratio: '24%', x: 10, y: 60, w: 48, h: 18, tone: 'private' },
        { code: '04', label: 'Window Light Gallery', ratio: '20%', x: 10, y: 80, w: 80, h: 10, tone: 'water' },
      ],
    },
    relatedSlugs: ['the-ivory-residence', 'meridian-workspace'],
  },
  {
    id: 'fa-04',
    slug: 'stillwater-retreat',
    index: '04',
    name: 'Stillwater Retreat',
    categoryLabel: 'Boutique Hospitality',
    filterCategory: 'Hospitality',
    conceptSummary:
      'An intimate waterside sanctuary pavilion framed by a serene limestone colonnade and cantilevered timber deck, glowing gently over mist-covered water at dusk.',
    designPhilosophy:
      'Hospitality becomes restorative when visual noise disappears. Stillwater Retreat choreographs arrival, stillness, and reflection through disciplined colonnade rhythm and warm indirect illumination.',
    architecturalInspiration:
      'Inspired by lakeside bathhouses and Japanese engawa verandas where a covered perimeter deck mediates gently between shelter and horizon.',
    fictionalSpecification: {
      illustrativeFootprint: '3,100 sq ft per suite pavilion (Fictional Concept Spec)',
      structuralSystem: 'Honed limestone colonnade & floating timber deck platform',
      daylightOrientation: '270-degree waterfront panorama with operable timber shutters',
      conceptualTypology: 'Boutique sanctuary suite concept',
    },
    materials: ['Natural Stone', 'Walnut', 'Linen', 'Brushed Brass'],
    materialHexSwatches: [
      { name: 'Honed Limestone', hex: '#D8CEBC' },
      { name: 'Oiled Teak / Walnut', hex: '#6E503B' },
      { name: 'Warm Plaster', hex: '#EFE9DE' },
      { name: 'Deep Slate Water', hex: '#2F3640' },
    ],
    challenges: [
      'Preserving tranquil twilight ambiance without creating harsh glare reflected on the lake surface.',
      'Offering expansive water panoramas while allowing guests total privacy on demand.',
      'Selecting exterior finishes capable of aging gracefully in humid waterfront conditions.',
    ],
    solutions: [
      'Concealed warm 2400K cove illumination inside plaster recesses so the pavilion emits a soft lantern-like glow.',
      'Integrated full-height sliding louvered timber shutters along the colonnade for adjustable screening.',
      'Elevated the entire timber terrace slightly above the waterline to create a crisp floating shadow line.',
    ],
    designDecisions: [
      {
        title: 'Colonnade Framing Rhythm',
        detail:
          'Evenly spaced honed stone piers divide the panoramic lake view into contemplative architectural vignettes.',
      },
      {
        title: 'Indirect Twilight Lighting',
        detail:
          'Zero exposed downlights in primary sightlines; concealed wall grazing emphasizes plaster texture and mirrors cleanly in the water.',
      },
      {
        title: 'Engawa Perimeter Terrace',
        detail:
          'A generous covered veranda wraps two elevations, inviting guests outdoors in both misty mornings and light rain.',
      },
    ],
    coverImage: '/src/assets/images/stillwater_retreat_pavilion_1797014459099.webp',
    coverAlt:
      'Stillwater Retreat — minimalist limestone colonnade hospitality pavilion glowing softly beside a calm misty reflecting lake at twilight.',
    gallery: [
      {
        id: 'sr-1',
        type: 'photo',
        title: 'Waterside Colonnade at Twilight',
        caption: 'Honed limestone piers, operable timber louvers, and warm interior cove lighting (illustrative concept render).',
        image: '/src/assets/images/stillwater_retreat_pavilion_1797014459099.webp',
        alt: 'Boutique hospitality pavilion reflecting on a still misty lake.',
      },
      {
        id: 'sr-2',
        type: 'elevation',
        title: 'Lakeside Colonnade Elevation',
        caption: 'Proportional bay study of limestone columns, roof eaves, and sliding shutter panels.',
        alt: 'Architectural colonnade elevation of Stillwater Retreat.',
      },
      {
        id: 'sr-3',
        type: 'section',
        title: 'Cantilevered Deck & Water Edge Section',
        caption: 'Illustrative threshold relationship between elevated deck, suite interior, and lake horizon.',
        alt: 'Waterfront threshold section diagram.',
      },
    ],
    spatialDiagram: {
      title: 'Sanctuary Pavilion Plan Study',
      subtitle: 'Illustrative hospitality layout — not for construction',
      zones: [
        { code: '01', label: 'Floating Veranda', ratio: '26%', x: 10, y: 54, w: 80, h: 24, tone: 'water' },
        { code: '02', label: 'Lounge Pavilion', ratio: '30%', x: 10, y: 16, w: 38, h: 34, tone: 'primary' },
        { code: '03', label: 'Sanctuary Suite', ratio: '28%', x: 52, y: 16, w: 38, h: 34, tone: 'private' },
        { code: '04', label: 'Spa & Timber Court', ratio: '16%', x: 24, y: 82, w: 52, h: 10, tone: 'courtyard' },
      ],
    },
    relatedSlugs: ['terra-house', 'the-courtyard-residence'],
  },
  {
    id: 'fa-05',
    slug: 'meridian-workspace',
    index: '05',
    name: 'Meridian Workspace',
    categoryLabel: 'Commercial Architecture',
    filterCategory: 'Commercial',
    conceptSummary:
      'A daylight-filled commercial atrium anchored by a monolithic honed travertine desk, fluted walnut acoustic core, and cantilevered concrete staircase with brushed bronze rails.',
    designPhilosophy:
      'Contemporary workplaces should elevate focus rather than broadcast corporate noise. Meridian Workspace applies residential-grade materiality and calm proportioning to a multi-level commercial headquarters concept.',
    architecturalInspiration:
      'Informed by civic libraries and museum atriums where clerestory daylight, warm timber acoustics, and clear vertical circulation foster composed collaboration.',
    fictionalSpecification: {
      illustrativeFootprint: '14,200 sq ft across 3 levels (Fictional Concept Spec)',
      structuralSystem: 'Architectural concrete core, cantilevered stair & steel-framed clerestory',
      daylightOrientation: 'North-facing roof clerestory washing a triple-height atrium',
      conceptualTypology: 'Boutique commercial headquarters concept',
    },
    materials: ['Walnut', 'Travertine', 'Brushed Brass', 'Exposed Concrete'],
    materialHexSwatches: [
      { name: 'Fluted Walnut', hex: '#5D402D' },
      { name: 'Vein-Cut Travertine', hex: '#D6CCB9' },
      { name: 'Lime Plaster Wall', hex: '#E4DEC9' },
      { name: 'Brushed Bronze', hex: '#8B7257' },
    ],
    challenges: [
      'Balancing open vertical connectivity across three floors with quiet acoustic separation for deep work.',
      'Bringing consistent, glare-free natural daylight deep into the center of a wide commercial floorplate.',
      'Creating an authoritative arrival sequence without relying on cold glass-and-chrome corporate tropes.',
    ],
    solutions: [
      'Inserted a central fluted walnut acoustic core housing meeting alcoves while absorbing atrium reverberation.',
      'Crowned the central hall with a baffled clerestory lantern washing lime-plastered walls in diffused daylight.',
      'Sculpted a cantilevered precast concrete staircase paired with continuous custom brushed bronze balustrades.',
    ],
    designDecisions: [
      {
        title: 'Fluted Walnut Acoustic Anchor',
        detail:
          'Vertical timber battens backed by acoustic felt dampen footfall and conversation across the triple-height hall.',
      },
      {
        title: 'Monolithic Arrival Threshold',
        detail:
          'A single vein-cut travertine reception block grounds the atrium without competing with the architectural staircase.',
      },
      {
        title: 'Perimeter Work Galleries',
        detail:
          'Glass-fronted studio wings overlook the central light court while preserving acoustic autonomy for teams.',
      },
    ],
    coverImage: '/src/assets/images/meridian_workspace_atrium_1797014459405.webp',
    coverAlt:
      'Meridian Workspace — daylight-filled commercial atrium with monolithic travertine desk, fluted walnut paneling, and cantilevered stair with brushed bronze rail.',
    gallery: [
      {
        id: 'mw-1',
        type: 'photo',
        title: 'Clerestory Atrium & Fluted Walnut Core',
        caption: 'Monolithic travertine arrival desk, fluted walnut acoustic core, and bronze handrail (illustrative concept render).',
        image: '/src/assets/images/meridian_workspace_atrium_1797014459405.webp',
        alt: 'Contemporary commercial workspace atrium with fluted walnut and travertine desk.',
      },
      {
        id: 'mw-2',
        type: 'elevation',
        title: 'Atrium Elevation & Stair Geometry',
        caption: 'Vertical circulation study linking ground arrival with upper studio galleries.',
        alt: 'Commercial atrium elevation diagram.',
      },
      {
        id: 'mw-3',
        type: 'section',
        title: 'Clerestory Daylight Penetration Section',
        caption: 'Conceptual daylight wash across triple-height lime plaster surfaces.',
        alt: 'Clerestory daylight architectural section diagram.',
      },
    ],
    spatialDiagram: {
      title: 'Commercial Atrium Circulation Study',
      subtitle: 'Illustrative floorplate zoning — not for construction',
      zones: [
        { code: '01', label: 'Arrival & Light Court', ratio: '32%', x: 12, y: 46, w: 50, h: 36, tone: 'primary' },
        { code: '02', label: 'Fluted Acoustic Core', ratio: '24%', x: 34, y: 14, w: 32, h: 28, tone: 'courtyard' },
        { code: '03', label: 'Cantilevered Stair', ratio: '14%', x: 12, y: 14, w: 18, h: 28, tone: 'water' },
        { code: '04', label: 'Focus Studio Wing', ratio: '30%', x: 68, y: 14, w: 22, h: 68, tone: 'private' },
      ],
    },
    relatedSlugs: ['the-urban-loft', 'the-courtyard-residence'],
  },
  {
    id: 'fa-06',
    slug: 'the-ivory-residence',
    index: '06',
    name: 'The Ivory Residence',
    categoryLabel: 'Luxury Residential Interiors',
    filterCategory: 'Interior Design',
    secondaryCategories: ['Residential'],
    conceptSummary:
      'A serene residential interior composed in hand-troweled ivory lime plaster, honed cream marble, recessed American walnut shelving, and softly draped woven linen.',
    designPhilosophy:
      'True luxury resides in tactile restraint. By narrowing the chromatic spectrum to ivory, warm stone, and deep walnut, subtle shifts in natural light become the primary ornament of the salon.',
    architecturalInspiration:
      'Guided by Belgian minimalist interiors and sculptural stonework, where bespoke hearths, honest joinery, and quiet upholstery invite unhurried living.',
    fictionalSpecification: {
      illustrativeFootprint: '3,600 sq ft interior architecture (Fictional Concept Spec)',
      structuralSystem: 'Hand-troweled lime plaster envelope & carved honed marble hearth',
      daylightOrientation: 'Dual garden-facing steel-framed fenestration with linen drapery',
      conceptualTypology: 'Private residential interior concept',
    },
    materials: ['Marble', 'Walnut', 'Linen', 'Travertine'],
    materialHexSwatches: [
      { name: 'Ivory Lime Plaster', hex: '#EDE8DF' },
      { name: 'Honed Cream Marble', hex: '#DFD5C5' },
      { name: 'American Walnut', hex: '#5C3F2C' },
      { name: 'Woven Linen', hex: '#EAE3D6' },
    ],
    challenges: [
      'Maintaining visual richness and warmth across a predominantly monochrome ivory palette.',
      'Integrating a library wall and fireplace hearth as a cohesive architectural composition.',
      'Balancing formal entertaining elegance with tactile everyday comfort.',
    ],
    solutions: [
      'Layered five distinct surface textures—troweled plaster, honed marble, bouclé wool, raw linen, and satin walnut—so light reads differently across every plane.',
      'Recessed the custom walnut bookcase flush into the plaster wall beside an angled monolithic marble hearth.',
      'Paired curved sculptural seating with architectural timber lounge chairs and brushed bronze sconces.',
    ],
    designDecisions: [
      {
        title: 'Sculptural Beveled Marble Hearth',
        detail:
          'Deep mitered stone reveals catch grazing afternoon light, grounding the salon as a quiet focal anchor.',
      },
      {
        title: 'Flush Walnut Library Alcove',
        detail:
          'Integrating shelving into the wall thickness preserves clean plaster planes while introducing rich tonal depth.',
      },
      {
        title: 'Textural Monochromatic Layering',
        detail:
          'Relying on matte plaster, open-weave linen, and brushed brass rather than high-gloss finishes ensures timeless aging.',
      },
    ],
    coverImage: '/src/assets/images/ivory_residence_salon_1797014460766.webp',
    coverAlt:
      'The Ivory Residence — sunlit luxury residential living salon with honed cream marble fireplace, recessed walnut bookcase, ivory lime plaster, and sheer linen drapery.',
    gallery: [
      {
        id: 'ir-1',
        type: 'photo',
        title: 'Ivory Plaster Salon & Marble Hearth',
        caption: 'Beveled honed marble surround, flush walnut library alcove, and linen drapery (illustrative concept render).',
        image: '/src/assets/images/ivory_residence_salon_1797014460766.webp',
        alt: 'Luxury residential living salon in ivory plaster with marble fireplace.',
      },
      {
        id: 'ir-2',
        type: 'elevation',
        title: 'Hearth & Library Wall Elevation',
        caption: 'Balanced asymmetrical alignment between beveled marble hearth and recessed walnut joinery.',
        alt: 'Interior elevation diagram of hearth and bookcase wall.',
      },
      {
        id: 'ir-3',
        type: 'section',
        title: 'Drapery & Ceiling Beam Proportion Study',
        caption: 'Rhythmic ceiling joists and concealed curtain pockets preserving clean architectural lines.',
        alt: 'Interior proportion section study.',
      },
    ],
    spatialDiagram: {
      title: 'Residential Salon Composition Study',
      subtitle: 'Illustrative interior zoning — not for construction',
      zones: [
        { code: '01', label: 'Hearth Gathering Salon', ratio: '42%', x: 14, y: 18, w: 48, h: 48, tone: 'primary' },
        { code: '02', label: 'Walnut Library Wall', ratio: '18%', x: 66, y: 18, w: 22, h: 48, tone: 'courtyard' },
        { code: '03', label: 'Garden Aperture', ratio: '22%', x: 14, y: 70, w: 74, h: 16, tone: 'water' },
        { code: '04', label: 'Reading Alcove', ratio: '18%', x: 14, y: 6, w: 74, h: 10, tone: 'private' },
      ],
    },
    relatedSlugs: ['the-urban-loft', 'the-courtyard-residence'],
  },
];

export function filterProjects(category: ProjectFilterCategory): ArchitecturalProject[] {
  if (category === 'All') return PROJECTS;
  return PROJECTS.filter(
    (project) =>
      project.filterCategory === category ||
      Boolean(project.secondaryCategories?.includes(category)),
  );
}

export function getProjectBySlug(slug: string): ArchitecturalProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
