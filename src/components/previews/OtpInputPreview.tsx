import { OtpInput } from '@ailu-ui/react';
import { useState } from 'react';

export function OtpInputPreview() {
  const [codigo, setCodigo] = useState('');
  const [completo, setCompleto] = useState<string | null>(null);

  return (
    <div className="flex flex-col items-center gap-5">
      <OtpInput
        label="Código de verificación"
        value={codigo}
        onValueChange={setCodigo}
        onComplete={setCompleto}
        description="Puedes pegar el código completo."
        withSeparator
      />
      <OtpInput length={4} type="alphanumeric" label="Alfanumérico" />
      {completo ? (
        <span className="text-sm text-muted-foreground">Completado: {completo}</span>
      ) : null}
    </div>
  );
}
