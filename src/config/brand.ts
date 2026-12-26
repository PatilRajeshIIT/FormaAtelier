export const BRAND = {
  projectId: 'FL-D01',
  workPackage: 'FL-R01-B / FL-D01',
  name: 'Forma Atelier',
  tagline: 'Spaces shaped by intention.',
  industry: 'Architecture and Interior Design',
  disclosureShort: 'Original Concept Demonstration — Not a Client Commission.',
  disclosureAttribution: 'Designed and developed by NOETILUX AI.',
  disclosureFull:
    'Forma Atelier is a fictional architecture and interior design studio created by NOETILUX AI as an original concept demonstration (Project FL-D01). All projects, architectural narratives, spatial specifications, and studio workflows are illustrative demonstrations—not licensed architectural services, completed client commissions, or construction specifications.',
  palette: {
    warmIvory: '#EDE8DF',
    architecturalCharcoal: '#252522',
    naturalTaupe: '#A89A86',
    brushedBronze: '#8B7257',
    softLinen: '#F9F7F2',
  },
  // Official NOETILUX AI channels exclusively for website-development inquiries (never fictional architecture commissions)
  noetiluxInquiry: {
    heading: 'Want a website like this? Contact NOETILUX AI.',
    description:
      'Forma Atelier is a concept demonstration built to showcase bespoke digital craft for architecture, interior design, and luxury studios. For custom website design and engineering inquiries, connect directly with NOETILUX AI.',
    email: 'noetiluxai@gmail.com',
    emailHref:
      'mailto:noetiluxai@gmail.com?subject=Website%20Development%20Inquiry%20%E2%80%94%20Reference%20FL-D01%20Forma%20Atelier',
    whatsappHref:
      'https://wa.me/919067111988?text=Hello%20NOETILUX%20AI%2C%20I%20would%20like%20to%20inquire%20about%20a%20custom%20website%20similar%20to%20the%20Forma%20Atelier%20(FL-D01)%20demonstration.',
    whatsappConfigured: true,
    whatsappDisplay: '+91 9067111988',
    socials: [
    {
      id: 'brand-x',
      platform: 'x',
      label: 'X',
      handle: '@NOETILUXAI',
      url: 'https://x.com/NOETILUXAI',
      scope: 'brand',
      ariaLabel: 'Follow NOETILUX AI on X (opens in a new tab)',
    },
    {
      id: 'brand-instagram',
      platform: 'instagram',
      label: 'Instagram',
      handle: '@noetiluxai',
      url: 'https://www.instagram.com/noetiluxai/',
      scope: 'brand',
      ariaLabel: 'Follow NOETILUX AI on Instagram (opens in a new tab)',
    },
    {
      id: 'brand-facebook',
      platform: 'facebook',
      label: 'Facebook',
      handle: 'NOETILUX AI',
      url: 'https://www.facebook.com/profile.php?id=61597573044728',
      scope: 'brand',
      ariaLabel: 'Visit the official NOETILUX AI Facebook page (opens in a new tab)',
    },
    {
      id: 'brand-youtube',
      platform: 'youtube',
      label: 'YouTube',
      handle: '@NOETILUXAI',
      url: 'https://www.youtube.com/@NOETILUXAI',
      scope: 'brand',
      ariaLabel: 'Visit the official NOETILUX AI YouTube channel (opens in a new tab)',
    },
    ],
  },
} as const;

export interface NavItem {
  label: string;
  path: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Projects', path: '/projects' },
  { label: 'Materials', path: '/materials' },
  { label: 'Services', path: '/services' },
  { label: 'Studio', path: '/studio' },
  { label: 'Journal', path: '/journal' },
] as const;

export const FULL_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Materials & Finishes', path: '/materials' },
  { label: 'Services', path: '/services' },
  { label: 'Design Process', path: '/process' },
  { label: 'Studio', path: '/studio' },
  { label: 'Journal', path: '/journal' },
  { label: 'Consultation Brief', path: '/contact' },
  { label: 'Privacy & Disclosure', path: '/privacy' },
] as const;
