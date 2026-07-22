import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function AlertPreview() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert variant="info">
        <AlertTitle>Recordatorio</AlertTitle>
        <AlertDescription>Tu clase de boxeo empieza en 30 minutos.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Pago confirmado</AlertTitle>
        <AlertDescription>Tu membresía se renovó correctamente.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>Membresía vencida</AlertTitle>
        <AlertDescription>Renueva para seguir accediendo al gym.</AlertDescription>
      </Alert>
    </div>
  );
}
