import { describe, it, expect } from 'vitest';
import { deriveBrandScale } from '@/lib/branding/derive-brand-scale';
import { contrastRatio, normalizeHex } from '@/lib/branding/contrast';

const HEX = /^#[0-9a-f]{6}$/;

describe('deriveBrandScale', () => {
  it('produces a coherent scale for the brand primary #465FFF', () => {
    const scale = deriveBrandScale('#465FFF');

    expect(scale.primary).toBe('#465fff');
    for (const value of [
      scale.primary,
      scale.deep,
      scale.mild,
      scale.subtle,
      scale.onPrimary,
    ]) {
      expect(value).toMatch(HEX);
    }

    expect(scale.deep).not.toBe(scale.primary);
    expect(scale.mild).not.toBe(scale.primary);
    expect(scale.subtle).not.toBe(scale.primary);

    expect(['#ffffff', '#111827']).toContain(scale.onPrimary);
    expect(contrastRatio(scale.onPrimary, scale.primary)).toBeGreaterThanOrEqual(
      3,
    );
  });

  it('picks the on-primary color with the higher contrast', () => {
    for (const hex of ['#465FFF', '#22c55e', '#f5d90a', '#000000', '#ffffff']) {
      const scale = deriveBrandScale(hex);
      const white = contrastRatio('#ffffff', scale.primary);
      const dark = contrastRatio('#111827', scale.primary);
      const expected = white >= dark ? '#ffffff' : '#111827';
      expect(scale.onPrimary).toBe(expected);
    }
  });

  it('derives deep darker and mild lighter than primary for a mid-tone color', () => {
    const scale = deriveBrandScale('#7c3aed');
    const lum = (h: string) => contrastRatio(h, '#000000');
    expect(lum(scale.deep)).toBeLessThan(lum(scale.primary));
    expect(lum(scale.mild)).toBeGreaterThan(lum(scale.primary));
  });

  it('handles an arbitrary color and short hex form', () => {
    const long = deriveBrandScale('#0af');
    expect(long.primary).toBe(normalizeHex('#0af'));
    expect(long.primary).toMatch(HEX);
  });

  it('does not throw on invalid input and falls back safely', () => {
    for (const bad of ['', 'not-a-color', '#12', 'rgb(1,2,3)', '#zzzzzz']) {
      expect(() => deriveBrandScale(bad)).not.toThrow();
      const scale = deriveBrandScale(bad);
      expect(scale.primary).toMatch(HEX);
      expect(scale.onPrimary).toMatch(HEX);
    }
  });
});
