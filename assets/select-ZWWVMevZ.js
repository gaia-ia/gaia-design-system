const e=`import { Select } from "@gaia-dev/ui";
import { useState } from "react";

const options = [
  { value: "leitura", label: "Pode ver" },
  { value: "edicao", label: "Pode editar" },
  { value: "admin", label: "Administra" },
];

export default function Example() {
  const [value, setValue] = useState<string | number>("edicao");

  return (
    <div style={{ width: 240 }}>
      <Select
        id="permissao"
        label="Permissão"
        options={options}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
`;export{e as default};
