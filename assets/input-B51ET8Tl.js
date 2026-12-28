const n=`import { Input } from "@gaia-dev/ui";

export default function Example() {
  return (
    <div style={{ display: "grid", gap: 20, width: "100%", maxWidth: 320 }}>
      <Input
        id="input-nome"
        label="Nome"
        placeholder="Como quer ser chamado"
        hint="Aparece para o seu time."
      />
      <Input
        id="input-email"
        label="E-mail"
        defaultValue="nome@exemplo"
        error="Falta o final do endereço, como .com."
      />
    </div>
  );
}
`;export{n as default};
