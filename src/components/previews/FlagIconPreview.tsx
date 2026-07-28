import { FlagIcon } from '@ailu-ui/react';

const PAISES = [
  ['MX', 'México'], ['US', 'Estados Unidos'], ['ES', 'España'],
  ['BR', 'Brasil'], ['AR', 'Argentina'], ['JP', 'Japón'],
] as const;

export function FlagIconPreview() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {PAISES.map(([code, name]) => (
          <span key={code} className="flex items-center gap-2 text-sm text-foreground">
            <FlagIcon country={code} label={name} />
            {name}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <FlagIcon key={size} country="MX" size={size} label={`México ${size}`} />
        ))}
        <FlagIcon country="MX" size="lg" rounded label="México redondo" />
        <FlagIcon country="XX" size="lg" label="Código inválido" />
      </div>
    </div>
  );
}
