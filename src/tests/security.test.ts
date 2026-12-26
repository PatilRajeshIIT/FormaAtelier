import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  formatConsultationBriefText,
  INPUT_LIMITS,
  isSafeExternalUrl,
  isValidSlug,
  normalizeRoutePath,
  sanitizeTextInput,
  validateConsultationBrief,
} from '../lib/security';
import { resolveRoute } from '../lib/router';
import { BRAND } from '../config/brand';

function collectSourceFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'tests' || entry.name === 'assets') continue;
      files.push(...collectSourceFiles(full));
    } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      files.push(full);
    }
  }
  return files;
}

describe('FL-D01 Mandatory Security Test Suite', () => {
  it('1. Script injection sanitization strips <script> tags and unsafe schemes', () => {
    const payload = '<script>alert("xss")</script>Courtyard daylight study';
    const clean = sanitizeTextInput(payload, 200);
    expect(clean).not.toContain('<script>');
    expect(clean).not.toContain('</script>');
    expect(clean).toContain('Courtyard daylight study');
  });

  it('2. HTML injection sanitization strips inline event-handler tags', () => {
    const payload = '<img src=x onerror=alert(1)><b>Travertine</b>';
    const clean = sanitizeTextInput(payload, 200);
    expect(clean).not.toContain('<img');
    expect(clean).not.toContain('onerror=');
    expect(clean).toBe('Travertine');
  });

  it('3. Malicious URLs (javascript:, data:, vbscript:, http:) are rejected', () => {
    expect(isSafeExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeExternalUrl('JAVASCRIPT:void(0)')).toBe(false);
    expect(isSafeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeExternalUrl('vbscript:msgbox(1)')).toBe(false);
    expect(isSafeExternalUrl('http://insecure.example.com')).toBe(false);
    expect(isSafeExternalUrl('https://wa.me/919067111988?text=Hello')).toBe(true);
    expect(isSafeExternalUrl('mailto:noetiluxai@gmail.com')).toBe(true);
  });

  it('4. Protocol-relative URLs are strictly rejected', () => {
    expect(isSafeExternalUrl('//evil.example.com/phish')).toBe(false);
    expect(isSafeExternalUrl('\\\\evil.example.com\\share')).toBe(false);
    expect(normalizeRoutePath('//evil.example.com/phish')).toBe('/not-found');
  });

  it('5. Oversized inputs are truncated and rejected by validation', () => {
    const oversized = 'A'.repeat(10000);
    const truncated = sanitizeTextInput(oversized, INPUT_LIMITS.notesMaxChars);
    expect(truncated.length).toBe(INPUT_LIMITS.notesMaxChars);

    const validation = validateConsultationBrief({
      projectType: 'New Residential Architecture',
      propertyType: 'Private Residence / Villa',
      approximateArea: '4,000 sq ft',
      designStyle: 'Warm Architectural Minimalism',
      requiredSpaces: ['Living Salon'],
      materialPreferences: ['Travertine'],
      indicativeBudget: 'Tier A',
      preferredTimeline: '3-6 Months',
      additionalRequirements: 'B'.repeat(INPUT_LIMITS.notesMaxChars + 50),
    });
    expect(validation.valid).toBe(false);
    expect(validation.errors.additionalRequirements).toBeDefined();
  });

  it('6. Invalid project identifiers resolve to not-found and fail slug checks', () => {
    expect(isValidSlug('../etc/passwd')).toBe(false);
    expect(isValidSlug('<script>alert(1)</script>')).toBe(false);
    expect(isValidSlug('non-existent-slug')).toBe(true); // syntactically valid slug, rejected by registry lookup
    expect(resolveRoute('/projects/non-existent-slug').page).toBe('not-found');
    expect(resolveRoute('/projects/../../secret').page).toBe('not-found');
    expect(resolveRoute('/projects/the-courtyard-residence')).toEqual({
      page: 'project-detail',
      slug: 'the-courtyard-residence',
    });
  });

  it('7. Invalid routes resolve cleanly to not-found without throwing', () => {
    expect(resolveRoute('/admin').page).toBe('not-found');
    expect(resolveRoute('/api/internal').page).toBe('not-found');
    expect(resolveRoute('javascript:alert(1)').page).toBe('not-found');
    expect(resolveRoute(`/${'a'.repeat(500)}`).page).toBe('not-found');
  });

  it('8. Zero unexpected network requests (fetch/XMLHttpRequest/sendBeacon) in app source', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = collectSourceFiles(srcDir);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/\bfetch\s*\(/);
      expect(content).not.toMatch(/\bXMLHttpRequest\b/);
      expect(content).not.toMatch(/\bsendBeacon\s*\(/);
    }
  });

  it('9. Zero personal information persistence (localStorage/sessionStorage/document.cookie) in app source', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = collectSourceFiles(srcDir);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toMatch(/\blocalStorage\s*\./);
      expect(content).not.toMatch(/\bsessionStorage\s*\./);
      expect(content).not.toMatch(/\bdocument\.cookie\s*=/);
    }
  });

  it('10. Zero secret exposure or dangerous raw HTML injection in app source', () => {
    const srcDir = path.resolve(process.cwd(), 'src');
    const files = collectSourceFiles(srcDir);
    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(content).not.toContain('dangerouslySetInnerHTML');
      expect(content).not.toMatch(/AIza[0-9A-Za-z\-_]{35}/);
      expect(content).not.toMatch(/sk-[0-9A-Za-z]{20,}/);
    }
  });

  it('11. External links use safe validated URLs and rel="noopener noreferrer" isolation', () => {
    expect(isSafeExternalUrl(BRAND.noetiluxInquiry.emailHref)).toBe(true);
    expect(isSafeExternalUrl(BRAND.noetiluxInquiry.whatsappHref)).toBe(true);

    const contactFile = fs.readFileSync(
      path.resolve(process.cwd(), 'src/components/BrandLinks.tsx'),
      'utf8',
    );
    expect(contactFile).toContain('rel="noopener noreferrer"');
    expect(contactFile).toContain('isSafeExternalUrl');
  });

  it('12. Plain-text brief formatter sanitizes output and includes fictional disclosure', () => {
    const output = formatConsultationBriefText({
      projectType: 'New Residential Architecture',
      propertyType: 'Private Residence / Villa',
      approximateArea: '4,200 sq ft',
      designStyle: 'Warm Architectural Minimalism',
      requiredSpaces: ['Living Salon'],
      materialPreferences: ['Travertine'],
      indicativeBudget: 'Tier B',
      preferredTimeline: '3-6 Months',
      additionalRequirements: '<b>Quiet</b> courtyard with <script>bad()</script>oak soffits.',
    });
    expect(output).toContain('Original Concept Demonstration — Not a Client Commission.');
    expect(output).not.toContain('<script>');
    expect(output).not.toContain('<b>');
    expect(output).toContain('Quiet courtyard with bad()oak soffits.');
  });
});

it('matches the NOETILUX AI business contacts and social accounts', () => {
  const c=BRAND.noetiluxInquiry;
  expect(c.whatsappConfigured).toBe(true);
  expect(c.emailHref.split('?')[0]).toBe('mailto:noetiluxai@gmail.com');
  expect(c.whatsappHref.split('?')[0]).toBe('https://wa.me/919067111988');
  expect(c.socials.map(s=>s.url)).toEqual([
    'https://x.com/NOETILUXAI',
    'https://www.instagram.com/noetiluxai/',
    'https://www.facebook.com/profile.php?id=61597573044728',
    'https://www.youtube.com/@NOETILUXAI'
  ]);
  for(const s of c.socials) expect(isSafeExternalUrl(s.url)).toBe(true);
});
