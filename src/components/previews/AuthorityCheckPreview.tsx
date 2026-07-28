import { AuthorityCheck, Button, Segment, StatusTag } from '@ailu-ui/react';
import { useState } from 'react';

export function AuthorityCheckPreview() {
  const [rol, setRol] = useState<Set<string>>(new Set(['staff']));
  const actual = [...rol][0] ?? 'staff';
  const permisos = actual === 'admin' ? ['socios.leer', 'socios.borrar'] : ['socios.leer'];

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Segment
        size="sm"
        selectedKeys={rol}
        onSelectionChange={setRol}
        disallowEmptySelection
        aria-label="Rol simulado"
      >
        <Segment.Item id="staff">Staff</Segment.Item>
        <Segment.Item id="admin">Admin</Segment.Item>
      </Segment>

      <div className="flex flex-col gap-2 rounded-2xl border border-border p-4">
        <AuthorityCheck userAuthority={permisos} authority={['socios.leer']}>
          <StatusTag status="active" label="Puede ver socios" />
        </AuthorityCheck>

        <AuthorityCheck
          userAuthority={permisos}
          authority={['socios.borrar']}
          fallback={
            <span className="text-sm text-muted-foreground">
              Sin permiso para eliminar socios.
            </span>
          }
        >
          <Button size="sm" variant="danger">Eliminar socio</Button>
        </AuthorityCheck>
      </div>
    </div>
  );
}
