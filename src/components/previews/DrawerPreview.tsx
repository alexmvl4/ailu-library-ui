import {
  Button,
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@ailu-ui/react';
import { useState } from 'react';

const LADOS = ['right', 'left', 'top', 'bottom'] as const;

export function DrawerPreview() {
  const [placement, setPlacement] = useState<(typeof LADOS)[number]>('right');

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {LADOS.map((lado) => (
        <Drawer key={lado}>
          <DrawerTrigger asChild>
            <Button variant="outline" size="sm" onClick={() => setPlacement(lado)}>
              {lado}
            </Button>
          </DrawerTrigger>
          <DrawerContent placement={lado}>
            <DrawerHeader>
              <DrawerTitle>Detalle del socio</DrawerTitle>
              <DrawerDescription>
                Panel anclado al borde «{placement}».
              </DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <p className="text-sm text-muted-foreground">
                Membresía Premium · 12 asistencias este mes.
              </p>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline" size="sm">
                  Cerrar
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  );
}
