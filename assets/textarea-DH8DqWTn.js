const e=`import { Textarea } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ width: "100%", maxWidth: 360 }}>
      <Textarea
        id="mensagem"
        label="Mensagem"
        rows={4}
        placeholder="Conte o que aconteceu"
        hint="Até 200 caracteres."
      />
    </div>
  );
}
`;export{e as default};
