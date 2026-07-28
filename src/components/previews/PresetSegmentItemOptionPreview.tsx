import { PresetSegmentItemOption } from '@ailu-ui/react';
import { Dumbbell, Sparkles, Zap } from 'lucide-react';
import { useState } from 'react';

const PLANES = [
  { id: 'basico', title: 'Básico', description: 'Acceso a sala y 4 clases al mes.', price: '$450', icon: <Dumbbell size={18} /> },
  { id: 'premium', title: 'Premium', description: 'Clases ilimitadas y evaluación mensual.', price: '$1,200', icon: <Sparkles size={18} /> },
  { id: 'elite', title: 'Élite', description: 'Todo lo anterior más entrenador personal.', price: '$2,400', icon: <Zap size={18} /> },
];

export function PresetSegmentItemOptionPreview() {
  const [plan, setPlan] = useState('premium');

  return (
    <div role="radiogroup" aria-label="Plan" className="flex w-full max-w-sm flex-col gap-2">
      {PLANES.map((p) => (
        <PresetSegmentItemOption
          key={p.id}
          title={p.title}
          description={p.description}
          icon={p.icon}
          endContent={<span className="font-medium">{p.price}</span>}
          isSelected={plan === p.id}
          onSelect={() => setPlan(p.id)}
        />
      ))}
    </div>
  );
}
