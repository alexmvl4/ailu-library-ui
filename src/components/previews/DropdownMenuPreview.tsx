import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

export function DropdownMenuPreview() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Acciones del socio</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Gestionar</DropdownMenuLabel>
        <DropdownMenuItem>Ver perfil</DropdownMenuItem>
        <DropdownMenuItem>Editar plan</DropdownMenuItem>
        <DropdownMenuItem>Registrar pago</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem destructive>Dar de baja</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
