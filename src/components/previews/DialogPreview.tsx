import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@ailu-ui/react';
import { Button } from '@ailu-ui/react';

export function DialogPreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Cancelar membresía</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Cancelar tu membresía?</DialogTitle>
          <DialogDescription>
            Perderás el acceso a las clases al final del periodo actual.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Conservar</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Cancelar membresía</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
