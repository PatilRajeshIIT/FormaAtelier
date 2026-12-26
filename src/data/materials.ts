export type MaterialSlot = 'wall' | 'floor' | 'millwork' | 'accent';

export interface ArchitecturalMaterial {
  id: string;
  name: string;
  originNote: string;
  finish: string;
  defaultSlot: MaterialSlot;
  compatibleSlots: MaterialSlot[];
  baseHex: string;
  secondaryHex: string;
  veinHex: string;
  palette: { label: string; hex: string }[];
  description: string;
  tactileProfile: string;
  lightResponse: string;
  applications: string[];
  texturePattern: 'wood-light' | 'travertine' | 'marble' | 'concrete' | 'brass' | 'wood-dark' | 'linen' | 'stone';
}

export const MATERIALS: ArchitecturalMaterial[] = [
  {
    id: 'natural-oak',
    name: 'Natural Oak',
    originNote: 'Rift-cut European oak concept finish',
    finish: 'Matte raw-oil brushed grain',
    defaultSlot: 'floor',
    compatibleSlots: ['floor', 'millwork', 'wall'],
    baseHex: '#C5A984',
    secondaryHex: '#B29269',
    veinHex: '#94744E',
    palette: [
      { label: 'Heartwood', hex: '#C5A984' },
      { label: 'Brushed Grain', hex: '#AE8E67' },
      { label: 'Raw Sap', hex: '#D8C4A6' },
    ],
    description:
      'Straight-grained, pale natural oak finished with matte oil to preserve tactile open pores while lending quiet warmth beneath stone and plaster envelopes.',
    tactileProfile: 'Warm matte open grain',
    lightResponse: 'Soft diffused warm bounce',
    applications: [
      'Wide-plank residential flooring',
      'Full-height architectural cabinetry',
      'Cantilevered exterior soffit linings',
    ],
    texturePattern: 'wood-light',
  },
  {
    id: 'travertine',
    name: 'Travertine',
    originNote: 'Vein-cut porous limestone study',
    finish: 'Unfilled honed matte slab',
    defaultSlot: 'wall',
    compatibleSlots: ['wall', 'floor', 'millwork'],
    baseHex: '#DDD3C2',
    secondaryHex: '#CFC2AC',
    veinHex: '#B7A78F',
    palette: [
      { label: 'Ivory Bed', hex: '#DDD3C2' },
      { label: 'Sediment Vein', hex: '#BEB099' },
      { label: 'Warm Pore', hex: '#9D8E78' },
    ],
    description:
      'Linear sedimentary stone prized for horizontal strata and chalky warmth. Unfilled honed slabs catch raking daylight with quiet mineral depth.',
    tactileProfile: 'Chalky mineral micro-pores',
    lightResponse: 'Low-sheen architectural luminance',
    applications: [
      'Courtyard facade cladding & plinths',
      'Monolithic reception desks & hearths',
      'Continuous indoor-outdoor paving slabs',
    ],
    texturePattern: 'travertine',
  },
  {
    id: 'marble',
    name: 'Marble',
    originNote: 'Honed warm cream calcareous stone',
    finish: 'Velvet honed low-reflection finish',
    defaultSlot: 'millwork',
    compatibleSlots: ['wall', 'floor', 'millwork'],
    baseHex: '#EAE3D7',
    secondaryHex: '#DDD4C5',
    veinHex: '#B5A692',
    palette: [
      { label: 'Cream Field', hex: '#EAE3D7' },
      { label: 'Taupe Vein', hex: '#B5A692' },
      { label: 'Shadow Drift', hex: '#8F8272' },
    ],
    description:
      'Subtly veined ivory marble honed to eliminate mirror glare, offering quiet sculptural permanence for fireplace surrounds, islands, and vanity monoliths.',
    tactileProfile: 'Silky dense cool stone',
    lightResponse: 'Soft satin mineral reflection',
    applications: [
      'Sculptural fireplace surrounds',
      'Kitchen island & bath monoliths',
      'Gallery threshold sills and plinths',
    ],
    texturePattern: 'marble',
  },
  {
    id: 'exposed-concrete',
    name: 'Exposed Concrete',
    originNote: 'Architectural board-formed study',
    finish: 'Fine-aggregate mineral cast',
    defaultSlot: 'wall',
    compatibleSlots: ['wall', 'floor'],
    baseHex: '#C1BCB3',
    secondaryHex: '#ADA79E',
    veinHex: '#8E887E',
    palette: [
      { label: 'Pale Cast', hex: '#C1BCB3' },
      { label: 'Formwork Seam', hex: '#9B958B' },
      { label: 'Aggregate Tone', hex: '#767169' },
    ],
    description:
      'Warm-tinted architectural concrete cast with disciplined formwork joints, delivering structural honesty and a calm backdrop for natural timber and textiles.',
    tactileProfile: 'Mineral matte structural grain',
    lightResponse: 'Crisp shadow definition',
    applications: [
      'Cantilevered roof canopies and beams',
      'Load-bearing gallery shear walls',
      'Minimalist poured-in-place stairways',
    ],
    texturePattern: 'concrete',
  },
  {
    id: 'brushed-brass',
    name: 'Brushed Brass',
    originNote: 'Unlacquered architectural bronze-brass',
    finish: 'Directional satin hand-brushed',
    defaultSlot: 'accent',
    compatibleSlots: ['accent', 'millwork'],
    baseHex: '#9C805C',
    secondaryHex: '#8B7257',
    veinHex: '#C2A882',
    palette: [
      { label: 'Brushed Bronze', hex: '#8B7257' },
      { label: 'Warm Highlight', hex: '#B99C74' },
      { label: 'Deep Patina', hex: '#634F3A' },
    ],
    description:
      'Living architectural metal brushed in fine directional strokes. Ages gradually into a deeper bronze patina along handrails, mullions, and luminaire edges.',
    tactileProfile: 'Fine linear satin metal',
    lightResponse: 'Anisotropic warm specular highlight',
    applications: [
      'Slender glazing mullions and reveals',
      'Custom stair handrails & door hardware',
      'Suspended linear architectural lighting',
    ],
    texturePattern: 'brass',
  },
  {
    id: 'walnut',
    name: 'Walnut',
    originNote: 'American dark walnut acoustic study',
    finish: 'Hand-rubbed satin wax',
    defaultSlot: 'millwork',
    compatibleSlots: ['millwork', 'floor', 'wall'],
    baseHex: '#634734',
    secondaryHex: '#4F3727',
    veinHex: '#3A271B',
    palette: [
      { label: 'Roasted Umber', hex: '#634734' },
      { label: 'Deep Grain', hex: '#442E20' },
      { label: 'Warm Sapwood', hex: '#84654D' },
    ],
    description:
      'Rich chocolate-toned hardwood used to anchor bright plaster rooms with grounded depth, fluted acoustic paneling, and bespoke library joinery.',
    tactileProfile: 'Velvety satin dense timber',
    lightResponse: 'Absorbs excess glare with warm depth',
    applications: [
      'Fluted commercial acoustic walls',
      'Recessed residential library joinery',
      'Bespoke dining tables and door frames',
    ],
    texturePattern: 'wood-dark',
  },
  {
    id: 'linen',
    name: 'Linen',
    originNote: 'Unbleached Belgian flax weave study',
    finish: 'Heavyweight architectural drapery & upholstery',
    defaultSlot: 'accent',
    compatibleSlots: ['accent', 'wall'],
    baseHex: '#EAE4D8',
    secondaryHex: '#DDD5C5',
    veinHex: '#C7BDA9',
    palette: [
      { label: 'Soft Linen', hex: '#F3EFE7' },
      { label: 'Raw Flax', hex: '#DDD5C5' },
      { label: 'Woven Slub', hex: '#BFB5A2' },
    ],
    description:
      'Organic flax textile that softens sharp architectural geometry, diffuses intense daylight along full-height glazing, and enriches acoustic intimacy.',
    tactileProfile: 'Dry organic slub weave',
    lightResponse: 'Translucent luminous diffusion',
    applications: [
      'Floor-to-ceiling sheer window drapery',
      'Low-profile sculptural salon upholstery',
      'Acoustic fabric-wrapped wall panels',
    ],
    texturePattern: 'linen',
  },
  {
    id: 'natural-stone',
    name: 'Natural Stone',
    originNote: 'Bush-hammered warm quarry limestone',
    finish: 'Textured cleft architectural block',
    defaultSlot: 'floor',
    compatibleSlots: ['wall', 'floor'],
    baseHex: '#B6A996',
    secondaryHex: '#9E917D',
    veinHex: '#7D7261',
    palette: [
      { label: 'Quarry Sand', hex: '#B6A996' },
      { label: 'Cleft Shadow', hex: '#8E816E' },
      { label: 'Mineral Dust', hex: '#CFC5B5' },
    ],
    description:
      'Tactile hand-dressed stone blocks grounding architecture directly into landscape contours, ideal for dry-laid garden walls, colonnades, and plinths.',
    tactileProfile: 'Textured cleft mineral surface',
    lightResponse: 'Rich micro-shadow relief',
    applications: [
      'Hillside retaining walls and colonnades',
      'Exterior courtyard plinths and steps',
      'Textured entry threshold walls',
    ],
    texturePattern: 'stone',
  },
];

export interface RoomCompositionPreset {
  id: string;
  name: string;
  subtitle: string;
  wall: string;
  floor: string;
  millwork: string;
  accent: string;
}

export const ROOM_PRESETS: RoomCompositionPreset[] = [
  {
    id: 'warm-monolith',
    name: 'Warm Monolith',
    subtitle: 'Travertine, Natural Oak & Brushed Brass',
    wall: 'travertine',
    floor: 'natural-oak',
    millwork: 'walnut',
    accent: 'brushed-brass',
  },
  {
    id: 'quiet-gallery',
    name: 'Quiet Gallery',
    subtitle: 'Exposed Concrete, Marble & Linen',
    wall: 'exposed-concrete',
    floor: 'travertine',
    millwork: 'marble',
    accent: 'linen',
  },
  {
    id: 'earth-sanctuary',
    name: 'Earth Sanctuary',
    subtitle: 'Natural Stone, Walnut & Brushed Brass',
    wall: 'natural-stone',
    floor: 'natural-oak',
    millwork: 'walnut',
    accent: 'brushed-brass',
  },
];

export function getMaterialById(id: string): ArchitecturalMaterial {
  return MATERIALS.find((m) => m.id === id) ?? MATERIALS[0];
}
