import { describe, expect, it } from 'vitest';
import { filterProjects, getProjectBySlug, PROJECTS } from '../data/projects';
import { getMaterialById, MATERIALS, ROOM_PRESETS } from '../data/materials';
import { JOURNAL_ARTICLES, PROCESS_STAGES, SERVICES } from '../data/studioContent';
import { resolveRoute } from '../lib/router';

describe('FL-D01 Forma Atelier Functional Domain Tests', () => {
  it('includes exactly six fictional architectural projects with required metadata', () => {
    expect(PROJECTS).toHaveLength(6);
    const names = PROJECTS.map((p) => p.name);
    expect(names).toEqual([
      'The Courtyard Residence',
      'Terra House',
      'The Urban Loft',
      'Stillwater Retreat',
      'Meridian Workspace',
      'The Ivory Residence',
    ]);

    for (const project of PROJECTS) {
      expect(project.conceptSummary.length).toBeGreaterThan(30);
      expect(project.designPhilosophy.length).toBeGreaterThan(30);
      expect(project.challenges.length).toBeGreaterThanOrEqual(2);
      expect(project.solutions.length).toBeGreaterThanOrEqual(2);
      expect(project.materials.length).toBeGreaterThanOrEqual(3);
      expect(project.coverImage.startsWith('/src/assets/images/')).toBe(true);
    }
  });

  it('filters projects accurately across all four discipline categories', () => {
    expect(filterProjects('All')).toHaveLength(6);
    expect(filterProjects('Residential').length).toBeGreaterThanOrEqual(2);
    expect(filterProjects('Commercial').map((p) => p.slug)).toContain('meridian-workspace');
    expect(filterProjects('Hospitality').map((p) => p.slug)).toContain('stillwater-retreat');
    expect(filterProjects('Interior Design').map((p) => p.slug)).toEqual(
      expect.arrayContaining(['the-urban-loft', 'the-ivory-residence']),
    );
  });

  it('resolves all required website routes and project/journal slugs', () => {
    expect(resolveRoute('/')).toEqual({ page: 'home' });
    expect(resolveRoute('/studio')).toEqual({ page: 'studio' });
    expect(resolveRoute('/projects')).toEqual({ page: 'projects' });
    expect(resolveRoute('/services')).toEqual({ page: 'services' });
    expect(resolveRoute('/process')).toEqual({ page: 'process' });
    expect(resolveRoute('/materials')).toEqual({ page: 'materials' });
    expect(resolveRoute('/journal')).toEqual({ page: 'journal' });
    expect(resolveRoute('/contact')).toEqual({ page: 'contact' });
    expect(resolveRoute('/privacy')).toEqual({ page: 'privacy' });

    for (const p of PROJECTS) {
      expect(resolveRoute(`/projects/${p.slug}`)).toEqual({
        page: 'project-detail',
        slug: p.slug,
      });
      expect(getProjectBySlug(p.slug)?.name).toBe(p.name);
    }

    for (const a of JOURNAL_ARTICLES) {
      expect(resolveRoute(`/journal/${a.slug}`)).toEqual({
        page: 'journal-detail',
        slug: a.slug,
      });
    }
  });

  it('provides all eight architectural materials and valid room presets', () => {
    expect(MATERIALS).toHaveLength(8);
    expect(MATERIALS.map((m) => m.name)).toEqual([
      'Natural Oak',
      'Travertine',
      'Marble',
      'Exposed Concrete',
      'Brushed Brass',
      'Walnut',
      'Linen',
      'Natural Stone',
    ]);
    for (const preset of ROOM_PRESETS) {
      expect(getMaterialById(preset.wall).id).toBe(preset.wall);
      expect(getMaterialById(preset.floor).id).toBe(preset.floor);
      expect(getMaterialById(preset.millwork).id).toBe(preset.millwork);
      expect(getMaterialById(preset.accent).id).toBe(preset.accent);
    }
  });

  it('provides six services, six design process stages, and three original journal essays', () => {
    expect(SERVICES).toHaveLength(6);
    expect(PROCESS_STAGES).toHaveLength(6);
    expect(JOURNAL_ARTICLES).toHaveLength(3);
  });
});
