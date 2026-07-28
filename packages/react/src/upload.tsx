import * as React from 'react';
import { cn } from './cn';

export type UploadStatus = 'pending' | 'uploading' | 'done' | 'error';

export interface UploadFile {
  /** Identificador estable de la entrada. */
  id: string;
  name: string;
  size: number;
  status: UploadStatus;
  /** Progreso 0–100 mientras `status` es `uploading`. */
  progress?: number;
  error?: string;
  /** El File original, ausente en entradas precargadas del servidor. */
  file?: File;
}

export interface UploadProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    'onChange' | 'defaultValue'
  > {
  /** Lista controlada de archivos. */
  value?: UploadFile[];
  defaultValue?: UploadFile[];
  onChange?: (files: UploadFile[]) => void;
  /** Se dispara solo con los archivos recién añadidos. */
  onFilesAdded?: (files: File[]) => void;
  onRemove?: (file: UploadFile) => void;
  accept?: string;
  multiple?: boolean;
  /** Tamaño máximo por archivo, en bytes. */
  maxSize?: number;
  /** Número máximo de archivos en la lista. */
  maxFiles?: number;
  isDisabled?: boolean;
  /** Texto principal de la zona de soltado. */
  label?: React.ReactNode;
  description?: React.ReactNode;
}

const UploadIcon = (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
  </svg>
);

/** Bytes a texto legible. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB'];
  let value = bytes / 1024;
  let i = 0;
  while (value >= 1024 && i < units.length - 1) {
    value /= 1024;
    i++;
  }
  return `${value.toFixed(value < 10 ? 1 : 0)} ${units[i]}`;
}

let autoId = 0;

/**
 * Zona de carga de archivos con arrastrar y soltar más lista de adjuntos.
 *
 * El componente no sube nada: gestiona selección, validación y estado visual, y
 * deja la transferencia al consumidor, que actualiza `status` y `progress`.
 */
export function Upload({
  className,
  value,
  defaultValue,
  onChange,
  onFilesAdded,
  onRemove,
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  isDisabled = false,
  label = 'Arrastra archivos o haz clic para elegirlos',
  description,
  ...props
}: UploadProps) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<UploadFile[]>(defaultValue ?? []);
  const files = isControlled ? value : internal;
  const [isDragging, setDragging] = React.useState(false);
  const [rejected, setRejected] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const inputId = React.useId();

  const update = (next: UploadFile[]) => {
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const add = (incoming: FileList | null) => {
    if (!incoming || isDisabled) return;
    const list = Array.from(incoming);
    const accepted: UploadFile[] = [];
    let reason: string | null = null;

    for (const file of list) {
      if (maxSize && file.size > maxSize) {
        reason = `"${file.name}" supera el máximo de ${formatBytes(maxSize)}.`;
        continue;
      }
      if (maxFiles && files.length + accepted.length >= maxFiles) {
        reason = `Máximo ${maxFiles} archivo${maxFiles === 1 ? '' : 's'}.`;
        break;
      }
      accepted.push({
        id: `upload-${autoId++}`,
        name: file.name,
        size: file.size,
        status: 'pending',
        file,
      });
    }

    setRejected(reason);
    if (accepted.length === 0) return;
    update(multiple ? [...files, ...accepted] : accepted.slice(0, 1));
    onFilesAdded?.(accepted.map((a) => a.file as File));
  };

  const remove = (target: UploadFile) => {
    update(files.filter((f) => f.id !== target.id));
    onRemove?.(target);
  };

  const open = () => !isDisabled && inputRef.current?.click();

  return (
    <div className={cn('upload flex w-full flex-col gap-3', className)} {...props}>
      <div
        role="button"
        tabIndex={isDisabled ? -1 : 0}
        aria-disabled={isDisabled || undefined}
        aria-controls={inputId}
        onClick={open}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        }}
        // `dragover` requiere preventDefault; sin él el navegador abre el
        // archivo en una pestaña en vez de emitir el drop.
        onDragOver={(e) => {
          e.preventDefault();
          if (!isDisabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
        data-dragging={isDragging || undefined}
        className={cn(
          'upload__dropzone flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          isDragging
            ? 'border-primary bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))]'
            : 'border-border bg-card hover:border-[color-mix(in_srgb,var(--foreground)_18%,var(--border))]',
          isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
        )}
      >
        <span className="text-muted-foreground">{UploadIcon}</span>
        <span className="text-sm font-medium text-foreground">{label}</span>
        {description ? (
          <span className="text-xs text-muted-foreground">{description}</span>
        ) : null}
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={isDisabled}
        className="sr-only"
        onChange={(e) => {
          add(e.target.files);
          // Permite volver a elegir el mismo archivo tras quitarlo: sin esto
          // el input conserva el valor y no emite un nuevo change.
          e.target.value = '';
        }}
      />

      {rejected ? (
        <p role="alert" className="text-xs text-destructive">
          {rejected}
        </p>
      ) : null}

      {files.length > 0 ? (
        <ul className="upload__list flex flex-col gap-2">
          {files.map((file) => (
            <li
              key={file.id}
              data-status={file.status}
              className="upload__item flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="truncate text-sm text-foreground">{file.name}</span>
                <span className="text-xs text-muted-foreground">
                  {formatBytes(file.size)}
                  {file.status === 'error' && file.error ? ` · ${file.error}` : ''}
                </span>
                {file.status === 'uploading' ? (
                  <span
                    role="progressbar"
                    aria-valuenow={file.progress ?? 0}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="mt-0.5 h-1 w-full overflow-hidden rounded-full bg-muted"
                  >
                    <span
                      className="block h-full rounded-full bg-primary transition-[width] duration-200"
                      style={{ width: `${file.progress ?? 0}%` }}
                    />
                  </span>
                ) : null}
              </div>
              <span
                className={cn(
                  'shrink-0 text-xs',
                  file.status === 'done' && 'text-success',
                  file.status === 'error' && 'text-destructive',
                  (file.status === 'pending' || file.status === 'uploading') &&
                    'text-muted-foreground',
                )}
              >
                {file.status === 'done'
                  ? 'Listo'
                  : file.status === 'error'
                    ? 'Error'
                    : file.status === 'uploading'
                      ? `${file.progress ?? 0}%`
                      : 'En espera'}
              </span>
              <button
                type="button"
                onClick={() => remove(file)}
                disabled={isDisabled}
                aria-label={`Quitar ${file.name}`}
                className="shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
