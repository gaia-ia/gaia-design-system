const e=`import { InputGroup, InputGroupInput, Label } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 8, width: "100%", maxWidth: 320 }}>
      <Label htmlFor="label-empresa">Empresa</Label>
      <InputGroup>
        <InputGroupInput id="label-empresa" placeholder="Nome da empresa" />
      </InputGroup>
    </div>
  );
}
`;export{e as default};
