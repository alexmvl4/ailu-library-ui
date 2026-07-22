import { Avatar } from '@/components/ui/avatar';

export function AvatarPreview() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm" fallback="AL" />
      <Avatar size="md" fallback="MJ" />
      <Avatar
        size="lg"
        src="https://i.pravatar.cc/120?img=12"
        alt="Socio"
      />
    </div>
  );
}
