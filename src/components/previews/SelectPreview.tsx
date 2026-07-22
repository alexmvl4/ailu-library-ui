import { useState } from 'react';
import { Select } from '@/components/ui/select';

const options = [
  { value: 'boxeo', label: 'Boxeo' },
  { value: 'mma', label: 'MMA' },
  { value: 'bjj', label: 'BJJ' },
  { value: 'crossfit', label: 'CrossFit' },
  { value: 'yoga', label: 'Yoga', disabled: true },
];

export function SelectPreview() {
  const [value, setValue] = useState('');
  return (
    <div className="flex flex-col gap-3">
      <Select
        options={options}
        value={value}
        onValueChange={setValue}
        placeholder="Elige una clase"
        aria-label="Clase"
      />
      <span className="text-sm text-muted-foreground">
        Seleccionada: {value || 'ninguna'}
      </span>
    </div>
  );
}
