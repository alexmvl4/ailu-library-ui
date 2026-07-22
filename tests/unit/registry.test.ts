import { describe, it, expect } from 'vitest';
import {
  registry,
  categoryLabels,
  type ComponentCategory,
} from '@/registry/components';

const CATEGORIES: ReadonlySet<ComponentCategory> = new Set([
  'inputs',
  'display',
  'feedback',
  'overlay',
  'navigation',
  'data',
]);

describe('component registry', () => {
  it('registers exactly 19 components', () => {
    expect(registry).toHaveLength(19);
  });

  it('has a unique slug for every entry', () => {
    const slugs = registry.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('has non-empty name and code, a defined preview, and a valid category', () => {
    for (const entry of registry) {
      expect(entry.slug.trim().length).toBeGreaterThan(0);
      expect(entry.name.trim().length).toBeGreaterThan(0);
      expect(entry.code.trim().length).toBeGreaterThan(0);
      expect(entry.preview).toBeTypeOf('function');
      expect(CATEGORIES.has(entry.category)).toBe(true);
    }
  });

  it('has a label for every category used by an entry', () => {
    for (const entry of registry) {
      expect(categoryLabels[entry.category]).toBeTruthy();
    }
  });
});
