import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function CardPreview() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Plan Premium</CardTitle>
        <CardDescription>Acceso ilimitado a todas las clases.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Incluye boxeo, MMA, CrossFit y yoga sin límite mensual.
        </p>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" size="sm">
          Cancelar
        </Button>
        <Button size="sm">Contratar</Button>
      </CardFooter>
    </Card>
  );
}
