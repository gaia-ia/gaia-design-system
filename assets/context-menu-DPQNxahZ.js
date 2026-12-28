const n=`import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@gaia-dev/ui";

const area = {
  display: "grid",
  placeItems: "center",
  width: "100%",
  maxWidth: 360,
  height: 140,
  border: "1px dashed var(--input)",
  borderRadius: "var(--radius-lg)",
  color: "var(--muted-foreground)",
};

export default function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger style={area}>
        Clique com o botão direito
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Copiar
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Renomear</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Excluir</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
`;export{n as default};
