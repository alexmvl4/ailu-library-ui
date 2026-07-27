import { useState } from 'react';
import { Select } from '@ailu-ui/react';
import { GiBoxingGlove, GiHighKick, GiMuscleUp, GiMeditation } from 'react-icons/gi';
import { FaFistRaised } from 'react-icons/fa';

const options = [
  { value: 'boxeo', label: 'Boxeo', icon: <GiBoxingGlove />, iconColor: '#ef4444' },
  { value: 'mma', label: 'MMA', icon: <FaFistRaised />, iconColor: '#f59e0b' },
  { value: 'bjj', label: 'BJJ', icon: <GiHighKick />, iconColor: '#3b82f6' },
  { value: 'crossfit', label: 'CrossFit', icon: <GiMuscleUp />, iconColor: '#10b981' },
  { value: 'yoga', label: 'Yoga', icon: <GiMeditation />, iconColor: '#a855f7', disabled: true },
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
