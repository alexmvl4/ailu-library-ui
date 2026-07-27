import type { ExampleDoc } from '@/registry/components';
import {
  InputGroupBadgeExample,
  InputGroupCopyButtonExample,
  InputGroupDisabledExample,
  InputGroupIconTextExample,
  InputGroupLoadingExample,
  InputGroupPasswordExample,
  InputGroupPrefixIconExample,
  InputGroupPrefixSuffixExample,
  InputGroupShortcutExample,
  InputGroupSuffixIconExample,
  InputGroupTextAreaExample,
  InputGroupTextPrefixExample,
  InputGroupTextSuffixExample,
  InputGroupValidationExample,
  InputGroupVariantsExample,
} from '@/components/previews/InputGroupExamples';

/** Ejemplos del InputGroup, alineados con la documentación de HeroUI v3. */
export const inputGroupExamples: readonly ExampleDoc[] = [
  {
    title: 'Con icono de prefijo',
    description: 'Añade un icono antes del campo.',
    preview: InputGroupPrefixIconExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Search } from "lucide-react";

export function PrefixIcon() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><Search className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input placeholder="Buscar socios…" />
    </InputGroup>
  );
}`,
  },
  {
    title: 'Con icono de sufijo',
    description: 'Añade un icono después del campo.',
    preview: InputGroupSuffixIconExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Mail } from "lucide-react";

export function SuffixIcon() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Input type="email" placeholder="socio@gimnasio.mx" />
      <InputGroup.Suffix><Mail className="size-4" /></InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Prefijo y sufijo',
    description: 'Combina ambos extremos en el mismo borde.',
    preview: InputGroupPrefixSuffixExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Check, User } from "lucide-react";

export function PrefixAndSuffix() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><User className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input placeholder="alexis" />
      <InputGroup.Suffix><Check className="size-4 text-success" /></InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Prefijo de texto',
    description: 'Texto como prefijo: símbolos de moneda o protocolos.',
    preview: InputGroupTextPrefixExample,
    code: `import { InputGroup } from "@ailu-ui/react";

export function TextPrefix() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix>$</InputGroup.Prefix>
      <InputGroup.Input type="number" placeholder="0.00" />
    </InputGroup>
  );
}`,
  },
  {
    title: 'Sufijo de texto',
    description: 'Texto como sufijo: extensiones de dominio o unidades.',
    preview: InputGroupTextSuffixExample,
    code: `import { InputGroup } from "@ailu-ui/react";

export function TextSuffix() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Input placeholder="mi-gimnasio" />
      <InputGroup.Suffix>.com.mx</InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Icono de prefijo y texto de sufijo',
    description: 'Mezcla iconos y texto en el mismo grupo.',
    preview: InputGroupIconTextExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { CreditCard } from "lucide-react";

export function IconPrefixTextSuffix() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><CreditCard className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input type="number" placeholder="72" />
      <InputGroup.Suffix>kg</InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Botón de copiar',
    description:
      'Un Button isIconOnly dentro del sufijo; usa className="p-1" para ajustar el padding.',
    preview: InputGroupCopyButtonExample,
    code: `import { Button, InputGroup } from "@ailu-ui/react";
import { Check, Copy, Link } from "lucide-react";
import { useState } from "react";

export function CopyButtonSuffix() {
  const [copied, setCopied] = useState(false);
  const value = "https://ailu.ui/invitacion/9f3a";

  const copy = () => {
    navigator.clipboard?.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><Link className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input readOnly defaultValue={value} />
      <InputGroup.Suffix className="p-1">
        <Button isIconOnly size="sm" variant="ghost" aria-label="Copiar enlace" onPress={copy}>
          {copied ? <Check /> : <Copy />}
        </Button>
      </InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Mostrar contraseña',
    description: 'Botón en el sufijo para alternar la visibilidad.',
    preview: InputGroupPasswordExample,
    code: `import { Button, InputGroup } from "@ailu-ui/react";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export function PasswordToggle() {
  const [visible, setVisible] = useState(false);

  return (
    <InputGroup fullWidth>
      <InputGroup.Input type={visible ? "text" : "password"} defaultValue="s3cret-pass" />
      <InputGroup.Suffix className="p-1">
        <Button
          isIconOnly
          size="sm"
          variant="ghost"
          aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
          onPress={() => setVisible((v) => !v)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </Button>
      </InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Estado de carga',
    description: 'Spinner en el sufijo mientras se procesa el valor.',
    preview: InputGroupLoadingExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Globe, Loader2 } from "lucide-react";

export function LoadingState() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><Globe className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input defaultValue="mi-gimnasio.com" />
      <InputGroup.Suffix><Loader2 className="size-4 animate-spin" /></InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Atajo de teclado',
    description: 'Muestra el atajo que enfoca el campo.',
    preview: InputGroupShortcutExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Search } from "lucide-react";

export function KeyboardShortcut() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><Search className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input aria-label="Buscar" placeholder="Buscar…" />
      <InputGroup.Suffix>
        <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-xs">
          ⌘K
        </kbd>
      </InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Badge en el sufijo',
    description: 'Etiqueta de estado dentro del grupo.',
    preview: InputGroupBadgeExample,
    code: `import { Badge, InputGroup } from "@ailu-ui/react";
import { AtSign } from "lucide-react";

export function BadgeSuffix() {
  return (
    <InputGroup fullWidth>
      <InputGroup.Prefix><AtSign className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input defaultValue="alexis" />
      <InputGroup.Suffix><Badge>Pro</Badge></InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
  {
    title: 'Validación',
    description:
      'isInvalid tiñe el borde y el anillo de foco, y marca aria-invalid en el campo.',
    preview: InputGroupValidationExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Mail } from "lucide-react";
import { useState } from "react";

export function Validation() {
  const [value, setValue] = useState("correo-invalido");
  const isInvalid = !value.includes("@");

  return (
    <InputGroup fullWidth isInvalid={isInvalid}>
      <InputGroup.Prefix><Mail className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input required value={value} onChange={(e) => setValue(e.target.value)} />
    </InputGroup>
  );
}`,
  },
  {
    title: 'Deshabilitado',
    description: 'isDisabled se propaga al input y anula la interacción.',
    preview: InputGroupDisabledExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { CreditCard } from "lucide-react";

export function DisabledState() {
  return (
    <InputGroup fullWidth isDisabled>
      <InputGroup.Prefix><CreditCard className="size-4" /></InputGroup.Prefix>
      <InputGroup.Input defaultValue="Plan anual" />
    </InputGroup>
  );
}`,
  },
  {
    title: 'Variantes',
    description:
      'primary (con sombra) por defecto; secondary es plano, pensado para superficies.',
    preview: InputGroupVariantsExample,
    code: `import { InputGroup } from "@ailu-ui/react";

export function Variants() {
  return (
    <div className="flex flex-col gap-4">
      <InputGroup fullWidth>
        <InputGroup.Prefix>https://</InputGroup.Prefix>
        <InputGroup.Input placeholder="primary" />
      </InputGroup>

      <div className="rounded-2xl bg-muted p-4">
        <InputGroup fullWidth variant="secondary">
          <InputGroup.Prefix>https://</InputGroup.Prefix>
          <InputGroup.Input placeholder="secondary" />
        </InputGroup>
      </div>
    </div>
  );
}`,
  },
  {
    title: 'Con TextArea',
    description:
      'Con InputGroup.TextArea el contenedor crece y alinea prefijo y sufijo arriba.',
    preview: InputGroupTextAreaExample,
    code: `import { InputGroup } from "@ailu-ui/react";
import { Mail } from "lucide-react";
import { useState } from "react";

export function WithTextArea() {
  const [value, setValue] = useState("");

  return (
    <InputGroup fullWidth isInvalid={value.length > 500}>
      <InputGroup.Prefix><Mail className="size-4" /></InputGroup.Prefix>
      <InputGroup.TextArea
        rows={3}
        placeholder="Cuéntanos cómo fue tu sesión…"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <InputGroup.Suffix className="text-xs">{value.length}/500</InputGroup.Suffix>
    </InputGroup>
  );
}`,
  },
];
