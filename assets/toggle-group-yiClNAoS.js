const e=`import { ToggleGroup, ToggleGroupItem } from "@gaia-dev/ui";
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon } from "lucide-react";

export default function Example() {
  return (
    <ToggleGroup
      type="single"
      variant="outline"
      defaultValue="left"
      aria-label="Alinhamento"
    >
      <ToggleGroupItem value="left" aria-label="À esquerda">
        <AlignLeftIcon aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Ao centro">
        <AlignCenterIcon aria-hidden />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="À direita">
        <AlignRightIcon aria-hidden />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
`;export{e as default};
