import { IconText } from '@ailu-ui/react';
import { ArrowRight, CalendarDays, MapPin, Users } from 'lucide-react';

export function IconTextPreview() {
  return (
    <div className="flex flex-col gap-3 text-sm text-foreground">
      <IconText icon={<CalendarDays size={16} />}>Lunes y miércoles · 07:00</IconText>
      <IconText icon={<MapPin size={16} />} iconColor="var(--destructive)">
        Sucursal Centro
      </IconText>
      <IconText icon={<Users size={16} />} gap="md">
        14 socios inscritos
      </IconText>
      <IconText icon={<ArrowRight size={16} />} iconPosition="end">
        Ver detalle
      </IconText>
      <div className="w-40">
        <IconText icon={<MapPin size={16} />} truncate>
          Avenida de los Insurgentes Sur 1234, piso 5
        </IconText>
      </div>
    </div>
  );
}
