import { FsChart, Segment } from '@ailu-ui/react';
import { useState } from 'react';

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'];
const SERIES = [
  { id: 'altas', label: 'Altas', data: [24, 31, 28, 42, 38, 51, 47] },
  { id: 'bajas', label: 'Bajas', data: [12, 9, 14, 11, 16, 10, 8] },
];

export function FsChartPreview() {
  const [tipo, setTipo] = useState<'line' | 'area' | 'bar'>('area');

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <Segment
        size="sm"
        selectedKeys={[tipo]}
        onSelectionChange={(k) => {
          const next = [...k][0] as 'line' | 'area' | 'bar' | undefined;
          if (next) setTipo(next);
        }}
        disallowEmptySelection
        aria-label="Tipo de gráfico"
      >
        <Segment.Item id="line">Línea</Segment.Item>
        <Segment.Item id="area">Área</Segment.Item>
        <Segment.Item id="bar">Barras</Segment.Item>
      </Segment>

      <FsChart
        className="w-full"
        type={tipo}
        title="Altas y bajas de socios"
        description="Primeros siete meses de 2026"
        categories={MESES}
        series={SERIES}
      />
    </div>
  );
}
