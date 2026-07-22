import { deriveBrandScale } from './derive-brand-scale';

export const BRAND_STYLE_ID = 'fs-theme-schema';

export type ApplyBrandInput = {
  readonly primary: string;
  readonly secondary?: string | null;
};

function upsertStyle(cssText: string): void {
  let el = document.getElementById(BRAND_STYLE_ID) as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement('style');
    el.id = BRAND_STYLE_ID;
    document.head.appendChild(el);
  }
  el.textContent = cssText;
}

export function applyBrand({ primary, secondary }: ApplyBrandInput): void {
  if (typeof document === 'undefined') return;

  const p = deriveBrandScale(primary);
  const s = secondary ? deriveBrandScale(secondary) : null;

  const vars = [
    `--primary:${p.primary}`,
    `--ecme-primary:${p.primary}`,
    `--ecme-primary-deep:${p.deep}`,
    `--ecme-primary-mild:${p.mild}`,
    `--ecme-primary-subtle:${p.subtle}`,
    `--ecme-on-primary:${p.onPrimary}`,
    ...(s
      ? [
          `--secondary:${s.primary}`,
          `--ecme-secondary:${s.primary}`,
          `--ecme-secondary-deep:${s.deep}`,
          `--ecme-secondary-mild:${s.mild}`,
          `--ecme-secondary-subtle:${s.subtle}`,
          `--ecme-on-secondary:${s.onPrimary}`,
        ]
      : []),
  ].join(';');

  upsertStyle(`:root{${vars};}`);
}
