const n=`import {
  Button,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Renomear</Button>
      </PopoverTrigger>
      <PopoverContent>
        <Input id="popover-nome" label="Nome" defaultValue="Relatório" />
      </PopoverContent>
    </Popover>
  );
}
`;export{n as default};
