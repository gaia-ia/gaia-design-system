const e=`import { Checkbox } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Checkbox
        id="checkbox-resumo"
        value="resumo"
        label="Resumo semanal"
        defaultChecked
      />
      <Checkbox
        id="checkbox-novidades"
        value="novidades"
        label="Novidades do produto"
      />
    </div>
  );
}
`;export{e as default};
