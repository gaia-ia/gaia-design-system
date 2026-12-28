const a=`import { Badge } from "@gaia-dev/ui";

const row = { display: "flex", flexWrap: "wrap", gap: 8 } as const;

export default function Example() {
  return (
    <div style={row}>
      <Badge>Novo</Badge>
      <Badge variant="secondary">Rascunho</Badge>
      <Badge variant="outline">Arquivado</Badge>
      <Badge variant="success">Ativo</Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="info">Em análise</Badge>
      <Badge variant="destructive">Recusado</Badge>
    </div>
  );
}
`;export{a as default};
