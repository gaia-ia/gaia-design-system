const e=`import {
  Button,
  Input,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@gaia-dev/ui";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Filtrar</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filtros</SheetTitle>
          <SheetDescription>Mostre só o que importa agora.</SheetDescription>
        </SheetHeader>
        <div style={{ paddingInline: 16 }}>
          <Input id="sheet-etiqueta" label="Etiqueta" placeholder="Urgente" />
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button>Aplicar</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
`;export{e as default};
