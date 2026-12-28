const a=`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@gaia-dev/ui";

export default function Example() {
  return (
    <Tabs defaultValue="conta" style={{ width: "100%", maxWidth: 400 }}>
      <TabsList>
        <TabsTrigger value="conta">Conta</TabsTrigger>
        <TabsTrigger value="senha">Senha</TabsTrigger>
        <TabsTrigger value="avisos">Avisos</TabsTrigger>
      </TabsList>
      <TabsContent value="conta">Nome, foto e e-mail.</TabsContent>
      <TabsContent value="senha">Troca de senha e segurança.</TabsContent>
      <TabsContent value="avisos">O que chega por e-mail.</TabsContent>
    </Tabs>
  );
}
`;export{a as default};
