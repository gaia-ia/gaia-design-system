const n=`import { Button, ButtonGroup } from "@gaia-dev/ui";
import { ChevronDownIcon } from "lucide-react";

export default function Example() {
  return (
    <ButtonGroup aria-label="Salvar">
      <Button variant="outline">Salvar</Button>
      <Button variant="outline">Salvar e fechar</Button>
      <Button variant="outline" size="icon" aria-label="Mais opções">
        <ChevronDownIcon aria-hidden />
      </Button>
    </ButtonGroup>
  );
}
`;export{n as default};
