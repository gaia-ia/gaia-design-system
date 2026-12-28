const t=`import { Title } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <Title as="h2" variant="headline">
        Título da página
      </Title>
      <Title as="h3" variant="title">
        Título da seção
      </Title>
      <Title as="h4" variant="subtitle" tone="soft">
        Subtítulo
      </Title>
    </div>
  );
}
`;export{t as default};
