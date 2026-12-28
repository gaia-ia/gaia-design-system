const e=`import { Combobox } from "@gaia-dev/ui";
import { useState } from "react";

const options = [
  { value: "design", label: "Design" },
  { value: "engenharia", label: "Engenharia" },
  { value: "marketing", label: "Marketing" },
  { value: "suporte", label: "Suporte" },
];

export default function Example() {
  const [value, setValue] = useState<string | number | null>("design");

  return (
    <div style={{ width: 280 }}>
      <Combobox
        id="time"
        label="Time"
        placeholder="Escolha um time"
        searchPlaceholder="Buscar time"
        options={options}
        value={value ?? undefined}
        onChange={setValue}
        clearable
      />
    </div>
  );
}
`;export{e as default};
