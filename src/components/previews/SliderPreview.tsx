import { Slider } from '@ailu-ui/react';
import { useState } from 'react';

export function SliderPreview() {
  const [peso, setPeso] = useState<number | number[]>(70);
  const [rango, setRango] = useState<number | number[]>([20, 60]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider
        value={peso}
        onChange={setPeso}
        minValue={40}
        maxValue={140}
        aria-label="Peso corporal"
        formatOptions={{ style: 'unit', unit: 'kilogram' }}
      >
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb />
        </Slider.Track>
      </Slider>

      <Slider value={rango} onChange={setRango} aria-label="Rango de edad">
        <Slider.Output />
        <Slider.Track>
          <Slider.Fill />
          <Slider.Thumb index={0} />
          <Slider.Thumb index={1} />
        </Slider.Track>
      </Slider>
    </div>
  );
}
