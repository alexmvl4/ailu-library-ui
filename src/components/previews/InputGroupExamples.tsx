import { useState } from 'react';
import { Badge, Button, InputGroup } from '@ailu-ui/react';
import {
  AtSign,
  Check,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Globe,
  Link,
  Loader2,
  Mail,
  Search,
  User,
} from 'lucide-react';

const field = 'flex w-full max-w-sm flex-col gap-1.5';
const labelClass = 'text-sm font-medium text-foreground';

/** Icono antes del campo. */
export function InputGroupPrefixIconExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-search">
        Buscar
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <Search className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-search" placeholder="Buscar socios…" />
      </InputGroup>
    </div>
  );
}

/** Icono después del campo. */
export function InputGroupSuffixIconExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-mail">
        Correo
      </label>
      <InputGroup fullWidth>
        <InputGroup.Input
          id="ig-mail"
          type="email"
          placeholder="socio@gimnasio.mx"
        />
        <InputGroup.Suffix>
          <Mail className="size-4" />
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Prefijo y sufijo combinados. */
export function InputGroupPrefixSuffixExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-user">
        Usuario
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <User className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-user" placeholder="alexis" />
        <InputGroup.Suffix>
          <Check className="size-4 text-success" />
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Texto como prefijo (moneda, protocolo…). */
export function InputGroupTextPrefixExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-price">
        Precio de la membresía
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input id="ig-price" type="number" placeholder="0.00" />
      </InputGroup>
    </div>
  );
}

/** Texto como sufijo (dominio, unidades…). */
export function InputGroupTextSuffixExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-site">
        Sitio
      </label>
      <InputGroup fullWidth>
        <InputGroup.Input id="ig-site" placeholder="mi-gimnasio" />
        <InputGroup.Suffix>.com.mx</InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Icono de prefijo con texto de sufijo. */
export function InputGroupIconTextExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-weight">
        Peso corporal
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <CreditCard className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-weight" type="number" placeholder="72" />
        <InputGroup.Suffix>kg</InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Botón de copiar en el sufijo. */
export function InputGroupCopyButtonExample() {
  const [copied, setCopied] = useState(false);
  const value = 'https://ailu.ui/invitacion/9f3a';

  const copy = () => {
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-copy">
        Enlace de invitación
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <Link className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-copy" readOnly defaultValue={value} />
        <InputGroup.Suffix className="p-1">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label="Copiar enlace"
            onPress={copy}
          >
            {copied ? <Check /> : <Copy />}
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Mostrar/ocultar contraseña. */
export function InputGroupPasswordExample() {
  const [visible, setVisible] = useState(false);

  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-pass">
        Contraseña
      </label>
      <InputGroup fullWidth>
        <InputGroup.Input
          id="ig-pass"
          type={visible ? 'text' : 'password'}
          defaultValue="s3cret-pass"
        />
        <InputGroup.Suffix className="p-1">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            onPress={() => setVisible((v) => !v)}
          >
            {visible ? <EyeOff /> : <Eye />}
          </Button>
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Spinner de carga en el sufijo. */
export function InputGroupLoadingExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-loading">
        Verificando dominio
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <Globe className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-loading" defaultValue="mi-gimnasio.com" />
        <InputGroup.Suffix>
          <Loader2 className="size-4 animate-spin" />
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Atajo de teclado en el sufijo. */
export function InputGroupShortcutExample() {
  return (
    <div className={field}>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <Search className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input aria-label="Buscar" placeholder="Buscar…" />
        <InputGroup.Suffix>
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
            ⌘K
          </kbd>
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Badge de estado en el sufijo. */
export function InputGroupBadgeExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-badge">
        Cuenta
      </label>
      <InputGroup fullWidth>
        <InputGroup.Prefix>
          <AtSign className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-badge" defaultValue="alexis" />
        <InputGroup.Suffix>
          <Badge>Pro</Badge>
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}

/** Estado inválido y requerido. */
export function InputGroupValidationExample() {
  const [value, setValue] = useState('correo-invalido');
  const isInvalid = !value.includes('@');

  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-invalid">
        Correo <span className="text-destructive">*</span>
      </label>
      <InputGroup fullWidth isInvalid={isInvalid}>
        <InputGroup.Prefix>
          <Mail className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input
          id="ig-invalid"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </InputGroup>
      {isInvalid ? (
        <p className="text-xs text-destructive">Introduce un correo válido.</p>
      ) : null}
    </div>
  );
}

/** Grupo deshabilitado. */
export function InputGroupDisabledExample() {
  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-disabled">
        Plan asignado
      </label>
      <InputGroup fullWidth isDisabled>
        <InputGroup.Prefix>
          <CreditCard className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input id="ig-disabled" defaultValue="Plan anual" />
      </InputGroup>
    </div>
  );
}

/** Variantes primary y secondary. */
export function InputGroupVariantsExample() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <InputGroup fullWidth>
        <InputGroup.Prefix>https://</InputGroup.Prefix>
        <InputGroup.Input aria-label="Primary" placeholder="primary" />
      </InputGroup>
      <div className="rounded-2xl bg-muted p-4">
        <InputGroup fullWidth variant="secondary">
          <InputGroup.Prefix>https://</InputGroup.Prefix>
          <InputGroup.Input aria-label="Secondary" placeholder="secondary" />
        </InputGroup>
      </div>
    </div>
  );
}

/** Multilínea con prefijo y sufijo alineados arriba. */
export function InputGroupTextAreaExample() {
  const [value, setValue] = useState('');

  return (
    <div className={field}>
      <label className={labelClass} htmlFor="ig-textarea">
        Comentarios
      </label>
      <InputGroup fullWidth isInvalid={value.length > 500}>
        <InputGroup.Prefix>
          <Mail className="size-4" />
        </InputGroup.Prefix>
        <InputGroup.TextArea
          id="ig-textarea"
          rows={3}
          placeholder="Cuéntanos cómo fue tu sesión…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <InputGroup.Suffix className="text-xs">
          {value.length}/500
        </InputGroup.Suffix>
      </InputGroup>
    </div>
  );
}
