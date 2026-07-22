import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function AccordionPreview() {
  return (
    <Accordion type="single" defaultValue={['1']} className="w-full max-w-md">
      <AccordionItem value="1">
        <AccordionTrigger>¿Puedo congelar mi membresía?</AccordionTrigger>
        <AccordionContent>
          Sí, hasta 30 días al año sin costo desde tu portal de socio.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="2">
        <AccordionTrigger>¿Incluye todas las verticales?</AccordionTrigger>
        <AccordionContent>
          El plan Premium incluye boxeo, MMA, BJJ, CrossFit y yoga.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="3">
        <AccordionTrigger>¿Cómo registro mi asistencia?</AccordionTrigger>
        <AccordionContent>
          Con tu huella en el kiosko o escaneando el QR de la recepción.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
