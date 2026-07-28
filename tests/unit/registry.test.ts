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
  /*
   * Se comprueba que el catálogo no se vacíe, no un número exacto: fijar la
   * cuenta obliga a tocar el test en cada alta y no aporta nada que las
   * comprobaciones de forma de aquí abajo no cubran ya.
   */
  it('is not empty', () => {
    expect(registry.length).toBeGreaterThan(0);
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
