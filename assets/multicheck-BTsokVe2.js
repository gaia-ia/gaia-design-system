const e=`import { Multicheck } from "@gaia-dev/ui";
import { useState } from "react";

const options = [
  { value: "design", label: "Design" },
  { value: "engenharia", label: "Engenharia" },
  { value: "marketing", label: "Marketing" },
  { value: "suporte", label: "Suporte" },
];

export default function Example() {
  const [selected, setSelected] = useState(["design", "suporte"]);

  return (
    <div style={{ width: 320 }}>
      <Multicheck
        id="times"
        label="Times"
        options={options}
        selectedValues={selected}
        setSelectedValues={setSelected}
        selectPlaceholder="Escolha os times"
        searchPlaceholder="Buscar time"
        noOptionFoundText="Nada encontrado"
      />
    </div>
  );
}
`;export{e as default};
