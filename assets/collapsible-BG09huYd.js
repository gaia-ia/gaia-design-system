const n=`import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@gaia-dev/ui";
import { ChevronsUpDownIcon } from "lucide-react";

export default function Example() {
  return (
    <Collapsible defaultOpen style={{ width: "100%", maxWidth: 320 }}>
      <CollapsibleTrigger asChild>
        <Button variant="outline">
          Filtros avançados
          <ChevronsUpDownIcon aria-hidden />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p style={{ paddingBlock: 12 }}>Data, pessoa responsável e etiqueta.</p>
      </CollapsibleContent>
    </Collapsible>
  );
}
`;export{n as default};
