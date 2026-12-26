const CONTROL_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const HTML_TAG_RE = /<[^>]*>/g;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const INPUT_LIMITS = {
  areaMaxChars: 40,
  notesMaxChars: 600,
  customOptionMaxChars: 80,
  slugMaxChars: 80,
  routeMaxChars: 160,
} as const;

/**
 * Strips control characters, HTML tags, and enforces maximum string length.
 * React escapes text nodes by default; this adds defense-in-depth for plain-text exports and previews.
 */
export function sanitizeTextInput(raw: string, maxLength: number): string {
  if (typeof raw !== 'string') return '';
  const stripped = raw
    .replace(CONTROL_CHARS_RE, '')
    .replace(HTML_TAG_RE, '')
    .replace(/javascript:/gi, '')
    .replace(/vbscript:/gi, '')
    .replace(/data:/gi, '');
  return stripped.slice(0, Math.max(0, maxLength));
}

/**
 * Validates external URLs strictly against an explicit safe scheme allowlist.
 * Rejects protocol-relative URLs (//evil.example), javascript:, data:, vbscript:, and control chars.
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return false;
  if (CONTROL_CHARS_RE.test(trimmed)) return false;
  if (trimmed.startsWith('//') || trimmed.startsWith('\\\\')) return false;

  try {
    const parsed = new URL(trimmed);
    const allowedProtocols = new Set(['https:', 'mailto:']);
    if (!allowedProtocols.has(parsed.protocol)) {
      return false;
    }
    if (parsed.protocol === 'https:' && !parsed.hostname) {
      return false;
    }
    if (parsed.protocol === 'mailto:' && !trimmed.slice(7).includes('@')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Validates and normalizes internal application routes.
 * Rejects protocol-relative strings, embedded schemes, traversal segments, and oversized paths.
 */
export function normalizeRoutePath(rawPath: string): string {
  if (typeof rawPath !== 'string') return '/';
  const cleaned = rawPath.replace(CONTROL_CHARS_RE, '').trim();
  if (!cleaned || cleaned.length > INPUT_LIMITS.routeMaxChars) return '/not-found';

  // Reject scheme injections or protocol-relative paths
  if (
    cleaned.startsWith('//') ||
    /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleaned) ||
    cleaned.includes('..') ||
    cleaned.includes('\\') ||
    /[<>"'`]/.test(cleaned)
  ) {
    return '/not-found';
  }

  // Strip query/hash fragments after path
  const withoutHash = cleaned.replace(/^#/, '');
  const pathOnly = withoutHash.split('?')[0].split('#')[0];
  if (!pathOnly || pathOnly === '/') return '/';

  const prefixed = pathOnly.startsWith('/') ? pathOnly : `/${pathOnly}`;
  const trimmedTrailing = prefixed.length > 1 ? prefixed.replace(/\/+$/, '') : prefixed;

  // Reject double slashes inside path
  if (trimmedTrailing.includes('//')) return '/not-found';
  return trimmedTrailing.toLowerCase();
}

/**
 * Strictly validates project or article identifiers against lowercase hyphenated slugs.
 */
export function isValidSlug(slug: string): boolean {
  if (typeof slug !== 'string') return false;
  if (slug.length === 0 || slug.length > INPUT_LIMITS.slugMaxChars) return false;
  return SLUG_RE.test(slug);
}

export interface ConsultationBriefData {
  projectType: string;
  propertyType: string;
  approximateArea: string;
  designStyle: string;
  requiredSpaces: string[];
  materialPreferences: string[];
  indicativeBudget: string;
  preferredTimeline: string;
  additionalRequirements: string;
}

export interface BriefValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ConsultationBriefData, string>>;
}

export function validateConsultationBrief(data: ConsultationBriefData): BriefValidationResult {
  const errors: Partial<Record<keyof ConsultationBriefData, string>> = {};

  if (!data.projectType.trim()) {
    errors.projectType = 'Select a conceptual project type.';
  }
  if (!data.propertyType.trim()) {
    errors.propertyType = 'Select a property typology.';
  }
  const cleanArea = sanitizeTextInput(data.approximateArea, INPUT_LIMITS.areaMaxChars).trim();
  if (!cleanArea) {
    errors.approximateArea = 'Enter an illustrative approximate area (e.g., 3,200 sq ft or 300 sq m).';
  } else if (!/^[0-9,.\-\s]+(?:sq\.?\s*ft|sq\.?\s*m|m2|ft2|sqm|sqft)?$/i.test(cleanArea)) {
    errors.approximateArea = 'Use numeric values and optional units such as sq ft or sq m.';
  }
  if (!data.designStyle.trim()) {
    errors.designStyle = 'Select a preferred architectural direction.';
  }
  if (data.requiredSpaces.length === 0) {
    errors.requiredSpaces = 'Select at least one required spatial zone.';
  }
  if (data.materialPreferences.length === 0) {
    errors.materialPreferences = 'Select at least one material preference.';
  }
  if (!data.indicativeBudget.trim()) {
    errors.indicativeBudget = 'Select an indicative budget range.';
  }
  if (!data.preferredTimeline.trim()) {
    errors.preferredTimeline = 'Select a conceptual target timeline.';
  }
  if (data.additionalRequirements.length > INPUT_LIMITS.notesMaxChars) {
    errors.additionalRequirements = `Keep notes within ${INPUT_LIMITS.notesMaxChars} characters.`;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Formats a clean, plain-text consultation brief suitable for clipboard copy or local .txt export.
 */
export function formatConsultationBriefText(data: ConsultationBriefData): string {
  const cleanArea = sanitizeTextInput(data.approximateArea, INPUT_LIMITS.areaMaxChars).trim();
  const cleanNotes = sanitizeTextInput(data.additionalRequirements, INPUT_LIMITS.notesMaxChars).trim();

  return [
    'FORMA ATELIER — CONCEPTUAL ARCHITECTURE & INTERIOR BRIEF',
    '====================================================================',
    'DISCLOSURE: Original Concept Demonstration — Not a Client Commission.',
    'Designed and developed by NOETILUX AI (Project FL-D01).',
    'Generated locally in browser memory. No data was transmitted or stored.',
    '====================================================================',
    '',
    `Project Type:           ${sanitizeTextInput(data.projectType, 80)}`,
    `Property Typology:      ${sanitizeTextInput(data.propertyType, 80)}`,
    `Approximate Area:       ${cleanArea}`,
    `Preferred Direction:    ${sanitizeTextInput(data.designStyle, 80)}`,
    `Indicative Budget:      ${sanitizeTextInput(data.indicativeBudget, 80)}`,
    `Preferred Timeline:     ${sanitizeTextInput(data.preferredTimeline, 80)}`,
    '',
    'Required Spatial Zones:',
    ...data.requiredSpaces.map((space) => `  - ${sanitizeTextInput(space, 60)}`),
    '',
    'Selected Material Palette:',
    ...data.materialPreferences.map((mat) => `  - ${sanitizeTextInput(mat, 60)}`),
    '',
    'Additional Spatial Notes:',
    cleanNotes ? `  ${cleanNotes}` : '  None specified.',
    '',
    '--------------------------------------------------------------------',
    'Note: This structured brief is a local demonstration artifact only.',
    'Forma Atelier is a fictional studio and does not accept architectural commissions.',
  ].join('\n');
}
