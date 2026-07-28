import { InputGroup, Button } from '@ailu-ui/react';
import { Send } from 'lucide-react';

export function InputGroupPreview() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputGroup fullWidth>
        <InputGroup.Prefix>@</InputGroup.Prefix>
        <InputGroup.Input placeholder="usuario" />
      </InputGroup>

      <InputGroup fullWidth>
        <InputGroup.Prefix>https://</InputGroup.Prefix>
        <InputGroup.Input placeholder="mi-gimnasio.com" />
        <InputGroup.Suffix>.mx</InputGroup.Suffix>
      </InputGroup>

      <InputGroup fullWidth>
        <InputGroup.Input type="email" placeholder="correo@gimnasio.mx" />
        <InputGroup.Suffix className="p-1">
          <Button size="sm" isIconOnly aria-label="Enviar">
            <Send size={16} />
          </Button>
        </InputGroup.Suffix>
      </InputGroup>

      <InputGroup fullWidth>
        <InputGroup.Prefix>Cupos</InputGroup.Prefix>
        <InputGroup.Input type="number" defaultValue={12} min={0} max={40} />
      </InputGroup>

      <InputGroup fullWidth variant="secondary">
        <InputGroup.TextArea placeholder="Escribe una nota…" rows={3} />
      </InputGroup>
    </div>
  );
}
