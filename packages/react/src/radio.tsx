import * as React from 'react';
import { cn } from './cn';

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ className, label, id, disabled, ...props }, ref) => {
    const autoId = React.useId();
    const inputId = id ?? autoId;
    return (
      <label
        htmlFor={inputId}
        className={cn(
          'group inline-flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-foreground transition-colors select-none',
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-muted',
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="radio"
          disabled={disabled}
          className={cn('peer sr-only', className)}
          {...props}
        />
        {/* Control redondo: punto azul animado; el borde no cambia de color. */}
        <span
          aria-hidden="true"
          className={cn(
            'relative box-border flex h-[18px] w-[18px] shrink-0 rounded-full border-2 border-border bg-background transition-colors',
            'peer-checked:bg-white peer-checked:[&_.radio-ind]:scale-100',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
          )}
        >
          <span className="radio-ind absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-primary transition-transform duration-150 ease-out" />
        </span>
        {label ? <span>{label}</span> : null}
      </label>
    );
  },
);

Radio.displayName = 'Radio';

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
}

export function RadioGroup({ className, label, children, ...props }: RadioGroupProps) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('flex flex-col gap-0.5', className)}
      {...props}
    >
      {label ? (
        <span className="mb-1 px-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
      ) : null}
      {children}
    </div>
  );
}
