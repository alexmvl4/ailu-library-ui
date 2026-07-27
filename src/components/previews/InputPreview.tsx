import { Input } from '@ailu-ui/react';

export function InputPreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Input label="Nombre del socio" placeholder="Escribe el nombre" isClearable />
      <Input
        label="Correo"
        type="email"
        placeholder="correo@gimnasio.mx"
        description="Te enviaremos la confirmación aquí."
      />
      <Input label="Edad" type="number" min={16} max={99} placeholder="16 – 99" />
      <Input
        label="Contraseña"
        type="password"
        isRequired
        isInvalid
        errorMessage="Mínimo 8 caracteres."
        minLength={8}
      />
      <Input label="Deshabilitado" placeholder="No editable" isDisabled />
    </div>
  );
}
