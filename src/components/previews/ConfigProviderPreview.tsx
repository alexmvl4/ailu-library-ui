import { Button, Card, ConfigProvider, useConfig } from '@ailu-ui/react';

function Interior() {
  const { theme, resolvedTheme, setTheme, locale } = useConfig();
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title>Configuración activa</Card.Title>
        <Card.Description>
          theme: <code>{theme}</code> · resuelto: <code>{resolvedTheme}</code> · locale:{' '}
          <code>{locale}</code>
        </Card.Description>
      </Card.Header>
      <Card.Footer className="gap-2">
        {(['light', 'dark', 'system'] as const).map((t) => (
          <Button
            key={t}
            size="sm"
            variant={theme === t ? 'primary' : 'outline'}
            onClick={() => setTheme(t)}
          >
            {t}
          </Button>
        ))}
      </Card.Footer>
    </Card>
  );
}

export function ConfigProviderPreview() {
  return (
    // `target="self"` acota el tema a este subárbol: con el valor por defecto
    // escribiría en <html> y pelearía con el toggle del propio showcase.
    <ConfigProvider defaultTheme="system" locale="es-MX" target="self">
      <Interior />
    </ConfigProvider>
  );
}
