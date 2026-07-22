import { Radio, RadioGroup } from '@/components/ui/radio';

export function RadioPreview() {
  return (
    <RadioGroup label="Vertical favorita">
      <Radio name="vertical" label="Boxeo" defaultChecked />
      <Radio name="vertical" label="CrossFit" />
      <Radio name="vertical" label="Yoga" />
    </RadioGroup>
  );
}
