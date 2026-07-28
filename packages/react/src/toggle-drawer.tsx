import * as React from 'react';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerBody,
  DrawerFooter,
  type DrawerPlacement,
  type DrawerBackdropVariant,
} from './drawer';

export interface ToggleDrawerProps {
  /** Elemento que abre el panel. Recibe onClick y aria-expanded. */
  trigger: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  placement?: DrawerPlacement;
  backdrop?: DrawerBackdropVariant;
  isDismissable?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Drawer con su disparador ya cableado.
 *
 * Frente a `Drawer` —composable, donde cada pieza se coloca a mano— aquí basta
 * con pasar el trigger y el contenido: cubre el caso habitual sin repetir el
 * andamiaje en cada pantalla.
 */
export function ToggleDrawer({
  trigger,
  title,
  description,
  footer,
  placement = 'right',
  backdrop = 'opaque',
  isDismissable = true,
  defaultOpen = false,
  onOpenChange,
  className,
  children,
}: ToggleDrawerProps) {
  const [open, setOpen] = React.useState(defaultOpen);

  const change = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  return (
    <Drawer isOpen={open} onOpenChange={change}>
      {/* El trigger se clona en vez de envolverse: envolverlo añadiría un nodo
          que rompería layouts de flex o grid donde el botón es hijo directo. */}
      {React.cloneElement(
        trigger as React.ReactElement<{
          onClick?: React.MouseEventHandler;
          'aria-expanded'?: boolean;
        }>,
        { onClick: () => change(true), 'aria-expanded': open },
      )}

      <DrawerContent
        placement={placement}
        backdrop={backdrop}
        isDismissable={isDismissable}
        className={className}
      >
        {title || description ? (
          <DrawerHeader>
            {title ? <DrawerTitle>{title}</DrawerTitle> : null}
            {description ? <DrawerDescription>{description}</DrawerDescription> : null}
          </DrawerHeader>
        ) : null}
        <DrawerBody>{children}</DrawerBody>
        {footer ? <DrawerFooter>{footer}</DrawerFooter> : null}
      </DrawerContent>
    </Drawer>
  );
}
