const n=`import { Button, toast, Toaster } from "@gaia-dev/ui";

export default function Example() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Convite enviado", {
            description: "A pessoa recebe o e-mail em instantes.",
          })
        }
      >
        Enviar convite
      </Button>
      {/* Um só, na raiz do app. */}
      <Toaster />
    </>
  );
}
`;export{n as default};
