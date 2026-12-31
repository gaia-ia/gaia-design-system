const n=`import { Button, ModalButtons, ModalContent } from "@gaia-dev/ui";
import { useState } from "react";

export default function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Abrir modal
      </Button>
      {open && (
        <ModalContent title="Sair sem salvar?" onOpenChange={setOpen}>
          <p>As alterações desta página serão perdidas.</p>
          <ModalButtons>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Continuar editando
            </Button>
            <Button onClick={() => setOpen(false)}>Sair</Button>
          </ModalButtons>
        </ModalContent>
      )}
    </>
  );
}
`;export{n as default};
