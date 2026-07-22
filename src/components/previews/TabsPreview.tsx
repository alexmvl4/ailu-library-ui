import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function TabsPreview() {
  return (
    <Tabs defaultValue="rutina" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="rutina">Rutina</TabsTrigger>
        <TabsTrigger value="progreso">Progreso</TabsTrigger>
        <TabsTrigger value="pagos">Pagos</TabsTrigger>
      </TabsList>
      <TabsContent value="rutina" className="text-sm text-muted-foreground">
        Tu rutina de hoy: 5 rounds de sombra + técnica de jab.
      </TabsContent>
      <TabsContent value="progreso" className="text-sm text-muted-foreground">
        Llevas 12 asistencias este mes. ¡Buen ritmo!
      </TabsContent>
      <TabsContent value="pagos" className="text-sm text-muted-foreground">
        Próximo cargo: 15 de agosto por tu plan Premium.
      </TabsContent>
    </Tabs>
  );
}
