import { Button, Description, FieldError, Form, Input, Label } from '@ailu-ui/react';
import { useState } from 'react';

export function FormPreview() {
  const [enviado, setEnviado] = useState<string | null>(null);

  return (
    <Form
      className="w-full max-w-sm"
      validationBehavior="aria"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setEnviado(String(data.get('correo') ?? ''));
      }}
    >
      <div className="flex flex-col gap-1">
        <Label htmlFor="correo-socio" isRequired>
          Correo del socio
        </Label>
        <Input id="correo-socio" name="correo" type="email" placeholder="correo@gimnasio.mx" />
        <Description>Le enviaremos la confirmación de la reserva.</Description>
        <FieldError name="correo" />
      </div>
      <Button type="submit" size="sm" className="self-start">
        Registrar
      </Button>
      {enviado ? (
        <p className="text-sm text-muted-foreground">Enviado: {enviado}</p>
      ) : null}
    </Form>
  );
}
