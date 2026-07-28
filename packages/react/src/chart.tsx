import * as React from 'react';
import { cn } from './cn';

export type ChartType = 'donut' | 'pie' | 'radial' | 'sparkline';

export interface ChartSlice {
  id: string;
  label: string;
  value: number;
  /** Color CSS. Si se omite, se toma de la paleta por posición. */
  color?: string;
}

export interface ChartProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  type?: ChartType;
  /** Porciones. En `sparkline` solo se usa `value`, en orden. */
  data: readonly ChartSlice[];
  title?: React.ReactNode;
  /** Texto grande en el centro del donut. Por defecto, el total. */
  centerLabel?: React.ReactNode;
  centerSublabel?: React.ReactNode;
  size?: number;
  /** Grosor del anillo, en píxeles. */
  thickness?: number;
  showLegend?: boolean;
  /** Muestra el porcentaje junto a cada entrada de la leyenda. */
  showPercentage?: boolean;
  formatValue?: (value: number) => string;
  emptyMessage?: React.ReactNode;
}

const palette = [
  'var(--primary)',
  'var(--success)',
  'var(--warning)',
  'var(--destructive)',
  'var(--info)',
  'color-mix(in srgb, var(--primary) 50%, var(--card))',
];

/**
 * Gráficos de proporción: donut, tarta, radial y sparkline.
 *
 * Complementa a `FsChart`, que cubre series temporales (línea, área, barras).
 * Están separados a propósito: el eje cartesiano y la geometría polar no
 * comparten nada del cálculo, y unirlos daría un componente con dos mitades
 * inconexas.
 */
export const Chart = React.forwardRef<HTMLDivElement, ChartProps>(
  (
    {
      className,
      type = 'donut',
      data,
      title,
      centerLabel,
      centerSublabel,
      size = 180,
      thickness = 18,
      showLegend = true,
      showPercentage = true,
      formatValue,
      emptyMessage = 'Sin datos',
      ...props
    },
    ref,
  ) => {
    const [active, setActive] = React.useState<string | null>(null);
    const titleId = React.useId();

    const total = data.reduce((sum, slice) => sum + Math.max(slice.value, 0), 0);
    const isEmpty = data.length === 0 || total === 0;

    const format = React.useCallback(
      (v: number) => (formatValue ? formatValue(v) : new Intl.NumberFormat().format(v)),
      [formatValue],
    );

    if (type === 'sparkline') {
      const values = data.map((d) => d.value);
      const min = Math.min(...values, 0);
      const max = Math.max(...values, 1);
      const width = 100;
      const height = 28;
      const path = values
        .map((v, i) => {
          const x = values.length === 1 ? width / 2 : (i * width) / (values.length - 1);
          const y = height - ((v - min) / (max - min || 1)) * height;
          return `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`;
        })
        .join(' ');

      return (
        <div ref={ref} className={cn('chart chart--sparkline', className)} {...props}>
          {isEmpty ? (
            <span className="text-xs text-muted-foreground">{emptyMessage}</span>
          ) : (
            <svg
              role="img"
              aria-label={typeof title === 'string' ? title : 'Tendencia'}
              viewBox={`0 0 ${width} ${height}`}
              preserveAspectRatio="none"
              className="h-8 w-full"
            >
              <path
                d={path}
                fill="none"
                stroke={data[0]?.color ?? palette[0]}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                // Sin esto el trazo se deformaría con el estirado del viewBox.
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          )}
        </div>
      );
    }

    const radius = size / 2;
    const isPie = type === 'pie';
    const ringWidth = isPie ? radius : thickness;
    const innerRadius = radius - ringWidth;
    // El radio del trazo cae en mitad del anillo: `stroke-width` crece hacia
    // ambos lados de la línea.
    const strokeRadius = radius - ringWidth / 2;
    const circumference = 2 * Math.PI * strokeRadius;

    let offset = 0;
    const segments = data.map((slice, i) => {
      const fraction = Math.max(slice.value, 0) / total;
      const segment = {
        ...slice,
        color: slice.color ?? palette[i % palette.length],
        fraction,
        dash: fraction * circumference,
        offset,
      };
      offset += fraction * circumference;
      return segment;
    });

    const maxRadial = type === 'radial' ? Math.max(...data.map((d) => d.value), 1) : 1;

    return (
      <div
        ref={ref}
        className={cn('chart flex flex-col items-center gap-3', className)}
        {...props}
      >
        {title ? (
          <span id={titleId} className="text-sm font-medium text-foreground">
            {title}
          </span>
        ) : null}

        {isEmpty ? (
          <div
            className="grid place-items-center text-sm text-muted-foreground"
            style={{ height: size, width: size }}
          >
            {emptyMessage}
          </div>
        ) : (
          <div className="relative" style={{ width: size, height: size }}>
            <svg
              role="img"
              aria-labelledby={title ? titleId : undefined}
              aria-label={title ? undefined : 'Gráfico de proporción'}
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              // Gira el origen a las 12 en punto: por defecto los trazos SVG
              // arrancan a las 3, que no es como se lee un donut.
              style={{ transform: 'rotate(-90deg)' }}
            >
              {type === 'radial'
                ? data.map((slice, i) => {
                    const r = strokeRadius - i * (thickness + 4);
                    const c = 2 * Math.PI * r;
                    const color = slice.color ?? palette[i % palette.length];
                    return (
                      <React.Fragment key={slice.id}>
                        <circle
                          cx={radius}
                          cy={radius}
                          r={r}
                          fill="none"
                          stroke="var(--muted)"
                          strokeWidth={thickness}
                        />
                        <circle
                          cx={radius}
                          cy={radius}
                          r={r}
                          fill="none"
                          stroke={color}
                          strokeWidth={thickness}
                          strokeLinecap="round"
                          strokeDasharray={`${(slice.value / maxRadial) * c} ${c}`}
                        />
                      </React.Fragment>
                    );
                  })
                : segments.map((segment) => (
                    <circle
                      key={segment.id}
                      cx={radius}
                      cy={radius}
                      r={strokeRadius}
                      fill="none"
                      stroke={segment.color}
                      strokeWidth={ringWidth}
                      strokeDasharray={`${segment.dash} ${circumference - segment.dash}`}
                      strokeDashoffset={-segment.offset}
                      opacity={active === null || active === segment.id ? 1 : 0.35}
                      onPointerEnter={() => setActive(segment.id)}
                      onPointerLeave={() => setActive(null)}
                      style={{ transition: 'opacity 150ms ease' }}
                    />
                  ))}
            </svg>

            {type === 'donut' && (centerLabel || centerSublabel || total) ? (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5">
                <span className="text-lg font-semibold text-foreground">
                  {centerLabel ?? format(total)}
                </span>
                {centerSublabel ? (
                  <span className="text-xs text-muted-foreground">{centerSublabel}</span>
                ) : null}
              </div>
            ) : null}
          </div>
        )}

        {showLegend && !isEmpty ? (
          <ul className="chart__legend flex w-full flex-col gap-1">
            {segments.map((segment) => (
              <li
                key={segment.id}
                onPointerEnter={() => setActive(segment.id)}
                onPointerLeave={() => setActive(null)}
                className="flex items-center gap-2 text-sm"
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                <span className="min-w-0 flex-1 truncate text-muted-foreground">
                  {segment.label}
                </span>
                <span className="shrink-0 tabular-nums text-foreground">
                  {format(segment.value)}
                  {showPercentage ? (
                    <span className="ml-1 text-muted-foreground">
                      ({Math.round(segment.fraction * 100)}%)
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    );
  },
);
Chart.displayName = 'Chart';
