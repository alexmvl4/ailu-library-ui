import * as React from 'react';
import { cn } from './cn';

export interface CarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Índice visible controlado. */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Diapositivas visibles a la vez. */
  slidesPerView?: number;
  /** Vuelve al principio al pasar del último. */
  loop?: boolean;
  /** Milisegundos entre avances automáticos. `0` lo desactiva. */
  autoPlay?: number;
}

interface CarouselContextValue {
  index: number;
  count: number;
  slidesPerView: number;
  loop: boolean;
  go: (to: number) => void;
  next: () => void;
  prev: () => void;
  register: (total: number) => void;
}

const CarouselContext = React.createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const ctx = React.useContext(CarouselContext);
  if (!ctx) throw new Error('Carousel subcomponents must be used within <Carousel>');
  return ctx;
}

/**
 * Carrusel de diapositivas con teclado, autoplay y navegación por puntos.
 *
 * El desplazamiento se hace con `transform` sobre la pista, no con scroll
 * nativo: así la posición es determinista y no depende del snap del navegador.
 */
const CarouselRoot = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      className,
      index,
      defaultIndex = 0,
      onIndexChange,
      slidesPerView = 1,
      loop = false,
      autoPlay = 0,
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = index !== undefined;
    const [internal, setInternal] = React.useState(defaultIndex);
    const current = isControlled ? index : internal;
    const [count, setCount] = React.useState(0);
    const [isPaused, setPaused] = React.useState(false);

    const maxIndex = Math.max(0, count - slidesPerView);

    const go = React.useCallback(
      (to: number) => {
        const clamped = loop
          ? ((to % (maxIndex + 1)) + maxIndex + 1) % (maxIndex + 1)
          : Math.min(Math.max(to, 0), maxIndex);
        if (!isControlled) setInternal(clamped);
        onIndexChange?.(clamped);
      },
      [isControlled, loop, maxIndex, onIndexChange],
    );

    const next = React.useCallback(() => go(current + 1), [go, current]);
    const prev = React.useCallback(() => go(current - 1), [go, current]);

    React.useEffect(() => {
      if (!autoPlay || isPaused || count === 0) return;
      const id = setInterval(next, autoPlay);
      return () => clearInterval(id);
    }, [autoPlay, isPaused, next, count]);

    const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      }
    };

    return (
      <CarouselContext.Provider
        value={{ index: current, count, slidesPerView, loop, go, next, prev, register: setCount }}
      >
        <div
          ref={ref}
          role="region"
          aria-roledescription="carrusel"
          aria-label={props['aria-label'] ?? 'Carrusel'}
          onKeyDown={onKeyDown}
          // El autoplay se detiene con el puntero encima o con el foco dentro:
          // moverlo bajo el cursor o mientras se navega con teclado despista.
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
          }}
          className={cn('carousel relative', className)}
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
CarouselRoot.displayName = 'Carousel';

/** Pista que agrupa las diapositivas y aplica el desplazamiento. */
export const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { index, slidesPerView, register } = useCarousel();
  const total = React.Children.count(children);

  React.useEffect(() => {
    register(total);
  }, [total, register]);

  return (
    <div className="carousel__viewport overflow-hidden">
      <div
        ref={ref}
        className={cn(
          'carousel__track flex',
          '[transition:transform_320ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
          className,
        )}
        style={{ transform: `translateX(-${(index * 100) / slidesPerView}%)` }}
        {...props}
      >
        {React.Children.map(children, (child, i) => (
          <div
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${total}`}
            className="carousel__slide shrink-0 px-1"
            style={{ width: `${100 / slidesPerView}%` }}
          >
            {child}
          </div>
        ))}
      </div>
    </div>
  );
});
CarouselContent.displayName = 'Carousel.Content';

const Arrow = ({ left }: { left: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={left ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6'} />
  </svg>
);

const navClass =
  'carousel__nav absolute top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40';

export const CarouselPrevious = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { prev, index, loop } = useCarousel();
  return (
    <button
      ref={ref}
      type="button"
      onClick={prev}
      disabled={!loop && index === 0}
      aria-label="Anterior"
      className={cn(navClass, '-left-3', className)}
      {...props}
    >
      <Arrow left />
    </button>
  );
});
CarouselPrevious.displayName = 'Carousel.Previous';

export const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { next, index, count, slidesPerView, loop } = useCarousel();
  return (
    <button
      ref={ref}
      type="button"
      onClick={next}
      disabled={!loop && index >= count - slidesPerView}
      aria-label="Siguiente"
      className={cn(navClass, '-right-3', className)}
      {...props}
    >
      <Arrow left={false} />
    </button>
  );
});
CarouselNext.displayName = 'Carousel.Next';

/** Puntos de navegación, uno por posición alcanzable. */
export const CarouselDots = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { index, count, slidesPerView, go } = useCarousel();
  const positions = Math.max(1, count - slidesPerView + 1);

  return (
    <div
      ref={ref}
      className={cn('carousel__dots mt-3 flex justify-center gap-1.5', className)}
      {...props}
    >
      {Array.from({ length: positions }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => go(i)}
          aria-label={`Ir a la posición ${i + 1}`}
          aria-current={i === index || undefined}
          className={cn(
            'h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            i === index ? 'w-4 bg-primary' : 'w-1.5 bg-border hover:bg-muted-foreground',
          )}
        />
      ))}
    </div>
  );
});
CarouselDots.displayName = 'Carousel.Dots';

type CarouselComponent = typeof CarouselRoot & {
  Root: typeof CarouselRoot;
  Content: typeof CarouselContent;
  Previous: typeof CarouselPrevious;
  Next: typeof CarouselNext;
  Dots: typeof CarouselDots;
};

export const Carousel = Object.assign(CarouselRoot, {
  Root: CarouselRoot,
  Content: CarouselContent,
  Previous: CarouselPrevious,
  Next: CarouselNext,
  Dots: CarouselDots,
}) as CarouselComponent;
