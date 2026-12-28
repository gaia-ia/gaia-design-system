const e=`import { Alert, AlertDescription, AlertTitle } from "@gaia-dev/ui";
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";

const stack = { display: "grid", gap: 12, width: "100%", maxWidth: 460 };

export default function Example() {
  return (
    <div style={stack}>
      <Alert variant="success">
        <CircleCheckIcon aria-hidden />
        <AlertTitle>Alterações salvas</AlertTitle>
        <AlertDescription>Todos já veem a nova versão.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon aria-hidden />
        <AlertTitle>Não foi possível enviar</AlertTitle>
        <AlertDescription>Confira a conexão e tente de novo.</AlertDescription>
      </Alert>
    </div>
  );
}
`;export{e as default};
