import { CardShell, IconButton, RowActionsMenu } from '@ailu-ui/react';
import { RefreshCw } from 'lucide-react';
import { useState } from 'react';

export function CardShellPreview() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <CardShell
        title="Asistencias de la semana"
        description="Del 20 al 26 de julio"
        isLoading={loading}
        actions={
          <>
            <IconButton
              size="sm"
              aria-label="Recargar"
              onPress={() => {
                setLoading(true);
                setTimeout(() => setLoading(false), 1200);
              }}
            >
              <RefreshCw size={14} />
            </IconButton>
            <RowActionsMenu
              triggerLabel="Opciones del panel"
              actions={[
                { id: 'export', label: 'Exportar CSV' },
                { id: 'clear', label: 'Limpiar', destructive: true },
              ]}
            />
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          312 check-ins · 18% más que la semana anterior.
        </p>
      </CardShell>

      <CardShell
        title="Clases canceladas"
        emptyState="No hubo cancelaciones esta semana."
      />
    </div>
  );
}
