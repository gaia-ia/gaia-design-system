const r=`import { ProgressBar } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <ProgressBar size={4} currentStep={3} aria-label="Etapa 3 de 4" />
    </div>
  );
}
`;export{r as default};
