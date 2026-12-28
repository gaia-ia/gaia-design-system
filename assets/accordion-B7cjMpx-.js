const n=`import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="prazo"
      style={{ width: "100%", maxWidth: 420 }}
    >
      <AccordionItem value="prazo">
        <AccordionTrigger>Qual é o prazo?</AccordionTrigger>
        <AccordionContent>Até cinco dias úteis.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="troca">
        <AccordionTrigger>Posso trocar?</AccordionTrigger>
        <AccordionContent>Sim, em até 30 dias.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
`;export{n as default};
