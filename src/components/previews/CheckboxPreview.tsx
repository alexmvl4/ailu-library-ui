import { Checkbox } from '@ailu-ui/react';

export function CheckboxPreview() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox label="Recibir recordatorios de clase" defaultChecked />
      <Checkbox label="Aceptar términos y condiciones" />
      <Checkbox label="Opción deshabilitada" disabled />
    </div>
  );
}
