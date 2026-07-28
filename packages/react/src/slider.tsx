import * as React from 'react';
import { cn } from './cn';

export type SliderOrientation = 'horizontal' | 'vertical';

/** Estado expuesto a los hijos como función. */
export interface SliderRenderProps {
  value: number | number[];
  isDisabled: boolean;
  orientation: SliderOrientation;
}

export interface SliderProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    'defaultValue' | 'onChange' | 'children'
  > {
  value?: number | number[];
  defaultValue?: number | number[];
  onChange?: (value: number | number[]) => void;
  /** Se dispara al soltar el pulsador, no en cada paso intermedio. */
  onChangeEnd?: (value: number | number[]) => void;
  minValue?: number;
  maxValue?: number;
  step?: number;
  /** Formato de la etiqueta de valor (`Slider.Output`). */
  formatOptions?: Intl.NumberFormatOptions;
  orientation?: SliderOrientation;
  isDisabled?: boolean;
  children?: React.ReactNode | ((state: SliderRenderProps) => React.ReactNode);
}

interface SliderContextValue {
  values: number[];
  percents: number[];
  minValue: number;
  maxValue: number;
  orientation: SliderOrientation;
  isDisabled: boolean;
  isRange: boolean;
  formatted: string;
  trackRef: React.RefObject<HTMLDivElement | null>;
  startDrag: (index: number) => void;
  nudge: (index: number, delta: number) => void;
  setFromPointer: (index: number, clientX: number, clientY: number) => void;
  labelledBy?: string;
}

const SliderContext = React.createContext<SliderContextValue | null>(null);

function useSlider() {
  const ctx = React.useContext(SliderContext);
  if (!ctx) throw new Error('Slider subcomponents must be used within <Slider>');
  return ctx;
}

const toArray = (v: number | number[] | undefined, fallback: number) =>
  v === undefined ? [fallback] : Array.isArray(v) ? [...v] : [v];

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const SliderRoot = React.forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      className,
      value,
      defaultValue,
      onChange,
      onChangeEnd,
      minValue = 0,
      maxValue = 100,
      step = 1,
      formatOptions,
      orientation = 'horizontal',
      isDisabled = false,
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internal, setInternal] = React.useState<number[]>(() =>
      toArray(defaultValue ?? value, minValue),
    );
    const values = isControlled ? toArray(value, minValue) : internal;
    const isRange = Array.isArray(value ?? defaultValue);
    const trackRef = React.useRef<HTMLDivElement>(null);
    // El índice arrastrado vive en una ref: el listener de `pointermove` se
    // registra una vez y leerlo desde el estado lo dejaría desfasado.
    const dragging = React.useRef<number | null>(null);

    const span = Math.max(maxValue - minValue, 1);
    const percents = values.map((v) => ((v - minValue) / span) * 100);

    const emit = (next: number[], done: boolean) => {
      if (!isControlled) setInternal(next);
      const payload = isRange ? next : (next[0] as number);
      onChange?.(payload);
      if (done) onChangeEnd?.(payload);
    };

    /** Aplica un valor manteniendo el orden entre pulsadores de un rango. */
    const commit = (index: number, raw: number, done: boolean) => {
      const snapped = Math.round((raw - minValue) / step) * step + minValue;
      const lower = index > 0 ? (values[index - 1] as number) : minValue;
      const upper =
        index < values.length - 1 ? (values[index + 1] as number) : maxValue;
      const next = [...values];
      next[index] = clamp(snapped, lower, upper);
      if (next[index] !== values[index] || done) emit(next, done);
    };

    const setFromPointer = (index: number, clientX: number, clientY: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const ratio =
        orientation === 'vertical'
          ? 1 - (clientY - rect.top) / Math.max(rect.height, 1)
          : (clientX - rect.left) / Math.max(rect.width, 1);
      commit(index, minValue + clamp(ratio, 0, 1) * span, false);
    };

    const startDrag = (index: number) => {
      if (isDisabled) return;
      dragging.current = index;
    };

    React.useEffect(() => {
      if (isDisabled) return;
      const onMove = (e: PointerEvent) => {
        if (dragging.current === null) return;
        e.preventDefault();
        setFromPointer(dragging.current, e.clientX, e.clientY);
      };
      const onUp = () => {
        if (dragging.current === null) return;
        const index = dragging.current;
        dragging.current = null;
        commit(index, values[index] as number, true);
      };
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
      return () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
      };
    });

    const nudge = (index: number, delta: number) => {
      if (isDisabled) return;
      commit(index, (values[index] as number) + delta * step, true);
    };

    const formatter = React.useMemo(
      () => new Intl.NumberFormat(undefined, formatOptions),
      [formatOptions],
    );
    const formatted = values.map((v) => formatter.format(v)).join(' – ');

    const state: SliderRenderProps = {
      value: isRange ? values : (values[0] as number),
      isDisabled,
      orientation,
    };

    return (
      <SliderContext.Provider
        value={{
          values,
          percents,
          minValue,
          maxValue,
          orientation,
          isDisabled,
          isRange,
          formatted,
          trackRef,
          startDrag,
          nudge,
          setFromPointer,
          labelledBy: props['aria-labelledby'],
        }}
      >
        <div
          ref={ref}
          data-orientation={orientation}
          data-disabled={isDisabled || undefined}
          className={cn(
            'slider flex gap-2',
            orientation === 'vertical'
              ? 'slider--vertical h-40 flex-row items-center'
              : 'slider--horizontal w-full flex-col',
            isDisabled && 'opacity-50',
            className,
          )}
          {...props}
        >
          {typeof children === 'function' ? children(state) : children}
        </div>
      </SliderContext.Provider>
    );
  },
);
SliderRoot.displayName = 'Slider';

/** Etiqueta con el valor actual ya formateado. */
export const SliderOutput = React.forwardRef<
  HTMLOutputElement,
  Omit<React.HTMLAttributes<HTMLOutputElement>, 'children'> & {
    children?: React.ReactNode | ((state: { value: string }) => React.ReactNode);
  }
>(({ className, children, ...props }, ref) => {
  const { formatted } = useSlider();
  return (
    <output
      ref={ref}
      className={cn('slider__output text-sm text-muted-foreground', className)}
      {...props}
    >
      {typeof children === 'function'
        ? children({ value: formatted })
        : (children ?? formatted)}
    </output>
  );
});
SliderOutput.displayName = 'Slider.Output';

/** Carril. Un clic directo mueve el pulsador más cercano. */
export const SliderTrack = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const {
    trackRef,
    orientation,
    isDisabled,
    values,
    minValue,
    maxValue,
    setFromPointer,
    startDrag,
  } = useSlider();

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDisabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio =
      orientation === 'vertical'
        ? 1 - (e.clientY - rect.top) / Math.max(rect.height, 1)
        : (e.clientX - rect.left) / Math.max(rect.width, 1);
    const target = minValue + ratio * (maxValue - minValue);
    // Con un rango, el clic debe mover el pulsador más cercano, no siempre el
    // primero: si no, arrastrar por el carril daría saltos inesperados.
    let nearest = 0;
    values.forEach((v, i) => {
      if (Math.abs(v - target) < Math.abs((values[nearest] as number) - target))
        nearest = i;
    });
    startDrag(nearest);
    setFromPointer(nearest, e.clientX, e.clientY);
  };

  return (
    <div
      ref={(node) => {
        (trackRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }}
      onPointerDown={onPointerDown}
      className={cn(
        'slider__track relative rounded-full bg-muted',
        orientation === 'vertical' ? 'h-full w-1.5' : 'h-1.5 w-full',
        !isDisabled && 'cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});
SliderTrack.displayName = 'Slider.Track';

/** Tramo relleno. Con rango, cubre el hueco entre los dos pulsadores. */
export const SliderFill = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, style, ...props }, ref) => {
  const { percents, orientation, isRange } = useSlider();
  const from = isRange ? Math.min(...percents) : 0;
  const to = isRange ? Math.max(...percents) : (percents[0] as number);

  return (
    <div
      ref={ref}
      className={cn(
        'slider__fill absolute rounded-full bg-primary',
        orientation === 'vertical' ? 'w-full' : 'h-full',
        className,
      )}
      style={{
        ...(orientation === 'vertical'
          ? { bottom: `${from}%`, height: `${to - from}%` }
          : { left: `${from}%`, width: `${to - from}%` }),
        ...style,
      }}
      {...props}
    />
  );
});
SliderFill.displayName = 'Slider.Fill';

export interface SliderThumbProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onKeyDown'> {
  /** Índice del pulsador dentro del rango. Con un solo valor, `0`. */
  index?: number;
}

/** Pulsador arrastrable. Expone rol `slider` y navegación con teclado. */
export const SliderThumb = React.forwardRef<HTMLDivElement, SliderThumbProps>(
  ({ className, index = 0, style, ...props }, ref) => {
    const {
      percents,
      values,
      minValue,
      maxValue,
      orientation,
      isDisabled,
      startDrag,
      nudge,
      labelledBy,
    } = useSlider();
    const percent = percents[index] ?? 0;

    const onKeyDown = (e: React.KeyboardEvent) => {
      const map: Record<string, number> = {
        ArrowRight: 1,
        ArrowUp: 1,
        ArrowLeft: -1,
        ArrowDown: -1,
      };
      const delta = map[e.key];
      if (delta === undefined) return;
      e.preventDefault();
      nudge(index, delta);
    };

    return (
      <div
        ref={ref}
        role="slider"
        tabIndex={isDisabled ? -1 : 0}
        aria-valuemin={minValue}
        aria-valuemax={maxValue}
        aria-valuenow={values[index]}
        aria-orientation={orientation}
        aria-labelledby={labelledBy}
        aria-disabled={isDisabled || undefined}
        onPointerDown={(e) => {
          e.stopPropagation();
          startDrag(index);
        }}
        onKeyDown={onKeyDown}
        className={cn(
          'slider__thumb absolute size-4 rounded-full border-2 border-primary bg-card shadow-sm',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          !isDisabled && 'cursor-grab active:cursor-grabbing',
          className,
        )}
        style={{
          ...(orientation === 'vertical'
            ? { bottom: `${percent}%`, left: '50%', transform: 'translate(-50%, 50%)' }
            : { left: `${percent}%`, top: '50%', transform: 'translate(-50%, -50%)' }),
          ...style,
        }}
        {...props}
      />
    );
  },
);
SliderThumb.displayName = 'Slider.Thumb';

type SliderComponent = typeof SliderRoot & {
  Root: typeof SliderRoot;
  Output: typeof SliderOutput;
  Track: typeof SliderTrack;
  Fill: typeof SliderFill;
  Thumb: typeof SliderThumb;
};

export const Slider = Object.assign(SliderRoot, {
  Root: SliderRoot,
  Output: SliderOutput,
  Track: SliderTrack,
  Fill: SliderFill,
  Thumb: SliderThumb,
}) as SliderComponent;
