const o=`import { Body } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <Body as="p" variant="body_bold" tone="strong">
        O texto mais forte abre o assunto.
      </Body>
      <Body as="p">O texto comum explica.</Body>
      <Body as="p" variant="small_body" tone="soft">
        O texto suave completa.
      </Body>
      <Body as="p" variant="caption" tone="muted">
        A legenda fica por último.
      </Body>
    </div>
  );
}
`;export{o as default};
