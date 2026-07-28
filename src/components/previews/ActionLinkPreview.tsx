import { ActionLink } from '@ailu-ui/react';

export function ActionLinkPreview() {
  return (
    <div className="flex flex-col items-start gap-3 text-sm">
      <ActionLink href="#">Ver todos los socios</ActionLink>
      <ActionLink href="#" underline="always">Subrayado permanente</ActionLink>
      <ActionLink href="#" isMuted>Enlace secundario</ActionLink>
      <ActionLink href="https://heroui.com" isExternal>
        Documentación de HeroUI
      </ActionLink>
    </div>
  );
}
