const n=`import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@gaia-dev/ui";
import { SearchIcon } from "lucide-react";

export default function Example() {
  return (
    <InputGroup style={{ width: "100%", maxWidth: 360 }}>
      <InputGroupAddon>
        <SearchIcon aria-hidden />
      </InputGroupAddon>
      <InputGroupInput aria-label="Buscar" placeholder="Buscar projetos" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton>Buscar</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
`;export{n as default};
