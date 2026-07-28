import * as React from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';

export interface ConfigValue {
  /** Tema aplicado. `system` sigue la preferencia del sistema operativo. */
  theme: ThemeMode;
  /** Tema efectivo tras resolver `system`. */
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: ThemeMode) => void;
  /** Locale para fechas, horas y números. */
  locale: string;
  /** Radio base de los componentes (valor CSS). */
  radius?: string;
  /** Color de acento (valor CSS). Sobrescribe `--primary`. */
  accentColor?: string;
  /** Desactiva todas las animaciones de la librería. */
  disableAnimations: boolean;
}

const defaults: ConfigValue = {
  theme: 'system',
  resolvedTheme: 'light',
  setTheme: () => {},
  locale: 'es-MX',
  disableAnimations: false,
};

const ConfigContext = React.createContext<ConfigValue>(defaults);

/** Configuración global de la librería. Devuelve valores por defecto sin provider. */
export function useConfig(): ConfigValue {
  return React.useContext(ConfigContext);
}

export interface ConfigProviderProps {
  children: React.ReactNode;
  /** Tema controlado. */
  theme?: ThemeMode;
  defaultTheme?: ThemeMode;
  onThemeChange?: (theme: ThemeMode) => void;
  locale?: string;
  radius?: string;
  accentColor?: string;
  disableAnimations?: boolean;
  /**
   * Elemento donde se escriben `data-theme` y las variables CSS.
   * Por defecto `<html>`, que es donde las lee el tema de esta librería.
   */
  target?: 'root' | 'self';
}

/**
 * Provee tema, locale y tokens a todos los componentes de la librería.
 *
 * Escribe `data-theme` y las variables CSS en el DOM en lugar de repartirlas
 * por contexto: así los estilos, que son CSS puro, las heredan sin que cada
 * componente tenga que leerlas ni reenviarlas.
 */
export function ConfigProvider({
  children,
  theme,
  defaultTheme = 'system',
  onThemeChange,
  locale = 'es-MX',
  radius,
  accentColor,
  disableAnimations = false,
  target = 'root',
}: ConfigProviderProps) {
  const isControlled = theme !== undefined;
  const [internal, setInternal] = React.useState<ThemeMode>(defaultTheme);
  const mode = isControlled ? theme : internal;
  const [systemDark, setSystemDark] = React.useState(false);
  const selfRef = React.useRef<HTMLDivElement>(null);

  // Solo se suscribe cuando el tema es `system`: en modo fijo la preferencia
  // del sistema es irrelevante y el listener sería trabajo inútil.
  React.useEffect(() => {
    if (mode !== 'system' || typeof window === 'undefined') return;
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => setSystemDark(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, [mode]);

  const resolvedTheme: 'light' | 'dark' =
    mode === 'system' ? (systemDark ? 'dark' : 'light') : mode;

  React.useEffect(() => {
    const node =
      target === 'self' ? selfRef.current : document.documentElement;
    if (!node) return;

    const previousTheme = node.getAttribute('data-theme');
    node.setAttribute('data-theme', resolvedTheme);
    if (radius) node.style.setProperty('--radius', radius);
    if (accentColor) node.style.setProperty('--primary', accentColor);

    // Restaura al desmontar: un provider anidado o temporal no debe dejar el
    // documento con sus tokens una vez desaparece.
    return () => {
      if (previousTheme) node.setAttribute('data-theme', previousTheme);
      else node.removeAttribute('data-theme');
      if (radius) node.style.removeProperty('--radius');
      if (accentColor) node.style.removeProperty('--primary');
    };
  }, [resolvedTheme, radius, accentColor, target]);

  const setTheme = React.useCallback(
    (next: ThemeMode) => {
      if (!isControlled) setInternal(next);
      onThemeChange?.(next);
    },
    [isControlled, onThemeChange],
  );

  const value = React.useMemo<ConfigValue>(
    () => ({
      theme: mode,
      resolvedTheme,
      setTheme,
      locale,
      radius,
      accentColor,
      disableAnimations,
    }),
    [mode, resolvedTheme, setTheme, locale, radius, accentColor, disableAnimations],
  );

  return (
    <ConfigContext.Provider value={value}>
      {target === 'self' ? (
        <div ref={selfRef} className="contents">
          {children}
        </div>
      ) : (
        children
      )}
    </ConfigContext.Provider>
  );
}
