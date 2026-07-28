import { Segment } from '@ailu-ui/react';
import { useState } from 'react';

export function SegmentPreview() {
  const [vista, setVista] = useState<Set<string>>(new Set(['semana']));
  const [filtros, setFiltros] = useState<Set<string>>(new Set(['activos']));

  return (
    <div className="flex flex-col items-center gap-6">
      <Segment
        selectedKeys={vista}
        onSelectionChange={setVista}
        disallowEmptySelection
        aria-label="Rango de fechas"
      >
        <Segment.Item id="dia">Día</Segment.Item>
        <Segment.Item id="semana">Semana</Segment.Item>
        <Segment.Item id="mes">Mes</Segment.Item>
      </Segment>

      <Segment
        selectionMode="multiple"
        selectedKeys={filtros}
        onSelectionChange={setFiltros}
        isDetached
        size="sm"
        aria-label="Filtros de socios"
      >
        <Segment.Item id="activos">Activos</Segment.Item>
        <Segment.Item id="morosos">Morosos</Segment.Item>
        <Segment.Item id="nuevos">Nuevos</Segment.Item>
      </Segment>
    </div>
  );
}
