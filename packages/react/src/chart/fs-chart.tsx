import * as React from 'react';
import { cn } from '../cn';
import { Spinner } from '../spinner';

export type FsChartType = 'line' | 'area' | 'bar';

export interface FsSeries {
  id: string;
  label: string;
  /** Un valor por entrada de `categories`. `null` corta la línea. */
  data: readonly (number | null)[];
  /** Color CSS. Si se omite, se toma de la paleta por posición. */
  color?: string;
}

export interface FsChartProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  series: readonly FsSeries[];
  /** Etiquetas del eje X, una por punto. */
  categories: readonly string[];
  type?: FsChartType;
  title?: React.ReactNode;
  description?: React.ReactNode;
  height?: number;
  /** Fuerza el mínimo del eje Y. Por defecto `0`. */
  minValue?: number;
  maxValue?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  /** Formato de los valores en eje y tooltip. */
  formatValue?: (value: number) => string;
  isLoading?: boolean;
  emptyMessage?: React.ReactNode;
}

/**
 * Paleta por defecto en tokens del tema, no hex: así el gráfico sigue la marca
 * y responde al modo oscuro sin recolorearlo a mano.
 */
const palette = [
  'var(--primary)',
  'var(--success)',
  'var(--warning)',
  'var(--destructive)',
  'var(--info)',
];

const VIEW_W = 600;
const PAD_L = 44;
const PAD_R = 12;
const PAD_T = 12;
const PAD_B = 28;

/** Escalón "bonito" para las marcas del eje (1, 2, 5 × 10ⁿ). */
function niceStep(range: number, target: number) {
  const raw = range / Math.max(target, 1);
  const magnitude = 10 ** Math.floor(Math.log10(raw || 1));
  const normalized = raw / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}

/**
 * Gráfico de líneas, áreas o barras dibujado en SVG.
 *
 * Sin dependencias de gráficos: el paquete no tiene ninguna en runtime y añadir
 * una por los tres tipos habituales de un panel no compensa su peso.
 */
export function FsChart({
  className,
  series,
  categories,
  type = 'line',
  title,
  description,
  height = 240,
  minValue,
  maxValue,
  showGrid = true,
  showLegend = true,
  formatValue,
  isLoading = false,
  emptyMessage = 'Sin datos que mostrar',
  ...props
}: FsChartProps) {
  const [hovered, setHovered] = React.useState<number | null>(null);
  const titleId = React.useId();

  const format = React.useCallback(
    (v: number) => (formatValue ? formatValue(v) : new Intl.NumberFormat().format(v)),
    [formatValue],
  );

  const values = series.flatMap((s) =>
    s.data.filter((v): v is number => v !== null),
  );
  const isEmpty = categories.length === 0 || values.length === 0;

  const min = minValue ?? Math.min(0, ...values);
  const rawMax = maxValue ?? Math.max(...values, 0);
  // Sin margen superior la serie más alta toca el borde y se lee como recortada.
  const max = rawMax === min ? min + 1 : rawMax + (rawMax - min) * 0.1;

  const plotW = VIEW_W - PAD_L - PAD_R;
  const plotH = height - PAD_T - PAD_B;

  const xAt = (i: number) =>
    categories.length === 1
      ? PAD_L + plotW / 2
      : PAD_L + (i * plotW) / (categories.length - 1);
  const yAt = (v: number) => PAD_T + plotH - ((v - min) / (max - min)) * plotH;

  const ticks = React.useMemo(() => {
    const step = niceStep(max - min, 4);
    const out: number[] = [];
    for (let v = Math.ceil(min / step) * step; v <= max; v += step) out.push(v);
    return out;
  }, [min, max]);

  const linePath = (data: readonly (number | null)[]) => {
    let path = '';
    let pen = false;
    data.forEach((v, i) => {
      if (v === null) {
        // Un hueco corta el trazo en vez de unir los extremos: enlazarlos
        // inventaría una tendencia que los datos no respaldan.
        pen = false;
        return;
      }
      path += `${pen ? 'L' : 'M'}${xAt(i)},${yAt(v)} `;
      pen = true;
    });
    return path.trim();
  };

  const areaPath = (data: readonly (number | null)[]) => {
    const points = data
      .map((v, i) => (v === null ? null : { x: xAt(i), y: yAt(v) }))
      .filter((p): p is { x: number; y: number } => p !== null);
    if (points.length === 0) return '';
    const base = PAD_T + plotH;
    const top = points.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ');
    return `${top} L${points[points.length - 1]!.x},${base} L${points[0]!.x},${base} Z`;
  };

  const barGroupW = plotW / Math.max(categories.length, 1);
  const barW = (barGroupW * 0.6) / Math.max(series.length, 1);

  return (
    <div
      className={cn(
        'fs-chart flex w-full flex-col gap-3 rounded-2xl border border-border bg-card p-4',
        className,
      )}
      {...props}
    >
      {title || description ? (
        <div className="flex flex-col gap-0.5">
          {title ? (
            <span id={titleId} className="text-sm font-medium text-foreground">
              {title}
            </span>
          ) : null}
          {description ? (
            <span className="text-xs text-muted-foreground">{description}</span>
          ) : null}
        </div>
      ) : null}

      {showLegend && !isEmpty ? (
        <div className="fs-chart__legend flex flex-wrap items-center gap-3">
          {series.map((s, i) => (
            <span key={s.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: s.color ?? palette[i % palette.length] }}
              />
              {s.label}
            </span>
          ))}
        </div>
      ) : null}

      <div className="relative" style={{ height }}>
        {isLoading ? (
          <div className="absolute inset-0 grid place-items-center">
            <Spinner size="lg" label="Cargando gráfico" />
          </div>
        ) : isEmpty ? (
          <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
            {emptyMessage}
          </div>
        ) : (
          <svg
            role="img"
            aria-labelledby={title ? titleId : undefined}
            aria-label={title ? undefined : 'Gráfico'}
            viewBox={`0 0 ${VIEW_W} ${height}`}
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            onPointerLeave={() => setHovered(null)}
          >
            {showGrid
              ? ticks.map((tick) => (
                  <g key={tick}>
                    <line
                      x1={PAD_L}
                      x2={VIEW_W - PAD_R}
                      y1={yAt(tick)}
                      y2={yAt(tick)}
                      stroke="var(--border)"
                      strokeWidth="1"
                    />
                    <text
                      x={PAD_L - 8}
                      y={yAt(tick)}
                      textAnchor="end"
                      dominantBaseline="middle"
                      fill="var(--muted-foreground)"
                      fontSize="10"
                    >
                      {format(tick)}
                    </text>
                  </g>
                ))
              : null}

            {categories.map((label, i) => (
              <text
                key={label + i}
                x={type === 'bar' ? PAD_L + barGroupW * (i + 0.5) : xAt(i)}
                y={height - 8}
                textAnchor="middle"
                fill="var(--muted-foreground)"
                fontSize="10"
              >
                {label}
              </text>
            ))}

            {series.map((s, si) => {
              const color = s.color ?? palette[si % palette.length];
              if (type === 'bar') {
                return (
                  <g key={s.id}>
                    {s.data.map((v, i) =>
                      v === null ? null : (
                        <rect
                          key={i}
                          x={
                            PAD_L +
                            barGroupW * i +
                            (barGroupW - barW * series.length) / 2 +
                            barW * si
                          }
                          y={yAt(v)}
                          width={Math.max(barW - 2, 1)}
                          height={Math.max(PAD_T + plotH - yAt(v), 0)}
                          rx="2"
                          fill={color}
                          opacity={hovered === null || hovered === i ? 1 : 0.45}
                        />
                      ),
                    )}
                  </g>
                );
              }
              return (
                <g key={s.id}>
                  {type === 'area' ? (
                    <path d={areaPath(s.data)} fill={color} opacity="0.14" />
                  ) : null}
                  <path
                    d={linePath(s.data)}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                  {s.data.map((v, i) =>
                    v === null || hovered !== i ? null : (
                      <circle key={i} cx={xAt(i)} cy={yAt(v)} r="3.5" fill={color} />
                    ),
                  )}
                </g>
              );
            })}

            {/* Bandas invisibles: dan un objetivo de hover ancho por categoría,
                mucho más fácil de acertar que el punto de la serie. */}
            {categories.map((_, i) => (
              <rect
                key={`hit-${i}`}
                x={type === 'bar' ? PAD_L + barGroupW * i : xAt(i) - plotW / (categories.length * 2)}
                y={PAD_T}
                width={type === 'bar' ? barGroupW : plotW / categories.length}
                height={plotH}
                fill="transparent"
                onPointerEnter={() => setHovered(i)}
              />
            ))}
          </svg>
        )}

        {hovered !== null && !isEmpty && !isLoading ? (
          <div
            role="status"
            className="pointer-events-none absolute top-2 right-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs shadow-sm"
          >
            <p className="mb-0.5 font-medium text-foreground">{categories[hovered]}</p>
            {series.map((s, i) => (
              <p key={s.id} className="flex items-center gap-1.5 text-muted-foreground">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: s.color ?? palette[i % palette.length] }}
                />
                {s.label}:{' '}
                <span className="text-foreground">
                  {s.data[hovered] === null || s.data[hovered] === undefined
                    ? '—'
                    : format(s.data[hovered] as number)}
                </span>
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
