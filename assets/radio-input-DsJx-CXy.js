const n=`import { RadioInput } from "@gaia-dev/ui";

export default function Example() {
  return (
    <RadioInput
      name="plano"
      label="Plano"
      options={[
        { id: "plano-mensal", value: "mensal", label: "Mensal" },
        {
          id: "plano-anual",
          value: "anual",
          label: "Anual",
          defaultChecked: true,
        },
      ]}
    />
  );
}
`;export{n as default};
