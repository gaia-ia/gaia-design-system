const n=`import { Button } from "@gaia-dev/ui";
import { PlusIcon } from "lucide-react";

const row = { display: "flex", flexWrap: "wrap", gap: 8 } as const;

export default function Example() {
  return (
    <div style={row}>
      <Button>
        <PlusIcon aria-hidden />
        Criar
      </Button>
      <Button variant="secondary">Duplicar</Button>
      <Button variant="outline">Editar</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="destructive">Excluir</Button>
      <Button variant="link">Saiba mais</Button>
    </div>
  );
}
`;export{n as default};
