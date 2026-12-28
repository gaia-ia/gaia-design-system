const n=`import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@gaia-dev/ui";
import { FilePlusIcon, SettingsIcon, UsersIcon } from "lucide-react";

const frame = {
  width: "100%",
  maxWidth: 400,
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-lg)",
};

export default function Example() {
  return (
    <Command style={frame}>
      <CommandInput placeholder="O que você procura?" />
      <CommandList>
        <CommandEmpty>Nada encontrado.</CommandEmpty>
        <CommandGroup heading="Ações">
          <CommandItem>
            <FilePlusIcon aria-hidden />
            Novo arquivo
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <UsersIcon aria-hidden />
            Convidar pessoas
          </CommandItem>
          <CommandItem>
            <SettingsIcon aria-hidden />
            Configurações
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
`;export{n as default};
