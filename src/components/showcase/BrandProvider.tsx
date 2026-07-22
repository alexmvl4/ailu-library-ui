import { useEffect } from 'react';
import { applyBrand } from '@/lib/branding/apply-brand';

const DEFAULT_PRIMARY = '#465FFF';

function envPrimary(): string {
  const raw = import.meta.env.PUBLIC_BRAND_PRIMARY;
  return typeof raw === 'string' && raw.trim() ? raw.trim() : DEFAULT_PRIMARY;
}

async function fetchBrandPrimary(): Promise<string> {
  const apiUrl = import.meta.env.PUBLIC_API_URL;
  const fallback = envPrimary();
  if (!apiUrl) return fallback;
  try {
    const res = await fetch(`${apiUrl}/gym-settings/branding`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return fallback;
    const data: unknown = await res.json();
    const primary =
      data && typeof data === 'object' && 'primary_color' in data
        ? (data as { primary_color?: unknown }).primary_color
        : undefined;
    return typeof primary === 'string' && primary.trim()
      ? primary.trim()
      : fallback;
  } catch {
    return fallback;
  }
}

export function BrandProvider() {
  useEffect(() => {
    let active = true;
    applyBrand({ primary: envPrimary() });
    void fetchBrandPrimary().then((primary) => {
      if (active) applyBrand({ primary });
    });
    return () => {
      active = false;
    };
  }, []);

  return null;
}
