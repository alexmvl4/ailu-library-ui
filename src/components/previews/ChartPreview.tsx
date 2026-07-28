import { Chart } from '@ailu-ui/react';

const PLANES = [
  { id: 'premium', label: 'Premium', value: 128 },
  { id: 'basico', label: 'Básico', value: 96 },
  { id: 'elite', label: 'Élite', value: 24 },
];

export function ChartPreview() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-8">
      <Chart
        type="donut"
        title="Socios por plan"
        data={PLANES}
        centerSublabel="socios"
        className="w-56"
      />
      <Chart type="pie" title="Distribución" data={PLANES} showLegend={false} size={140} />
      <div className="flex w-40 flex-col gap-2">
        <span className="text-sm font-medium text-foreground">Tendencia</span>
        <Chart
          type="sparkline"
          data={[24, 31, 28, 42, 38, 51, 47].map((v, i) => ({
            id: String(i),
            label: String(i),
            value: v,
          }))}
        />
      </div>
    </div>
  );
}
