import { Input } from '@ailu-ui/react';

export function InputPreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input placeholder="Nombre del socio" />
      <Input type="email" placeholder="correo@gimnasio.mx" />
      <Input placeholder="Deshabilitado" disabled />
    </div>
  );
}
