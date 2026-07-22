import { useEffect, useState } from 'react';
import { Progress } from '@/components/ui/progress';

export function ProgressPreview() {
  const [value, setValue] = useState(30);

  useEffect(() => {
    const id = window.setInterval(() => {
      setValue((v) => (v >= 100 ? 0 : v + 10));
    }, 800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Progress value={value} />
      <span className="text-sm text-muted-foreground">Meta semanal: {value}%</span>
    </div>
  );
}
