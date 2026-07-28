import { PasswordInput } from '@ailu-ui/react';

export function PasswordInputPreview() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <PasswordInput label="Contraseña" placeholder="••••••••" showStrength />
      <PasswordInput
        label="Confirmar contraseña"
        defaultValue="123"
        isInvalid
        errorMessage="Las contraseñas no coinciden."
      />
    </div>
  );
}
