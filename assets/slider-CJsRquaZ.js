const e=`import { Slider } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ width: "100%", maxWidth: 320 }}>
      <Slider defaultValue={[20, 70]} thumbLabels={["Mínimo", "Máximo"]} />
    </div>
  );
}
`;export{e as default};
