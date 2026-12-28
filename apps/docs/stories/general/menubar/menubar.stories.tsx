import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@gaia-dev/ui";
import type { Meta, StoryObj } from "@storybook/react";
import { FilePlusIcon, PrinterIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";

const meta: Meta<typeof Menubar> = {
  title: "Components/general/Menubar",
  component: Menubar,
  tags: ["autodocs"],
  argTypes: {
    loop: {
      control: { type: "boolean" },
      description:
        "Volta ao primeiro menu ao navegar com as setas depois do último",
    },
    dir: {
      options: ["ltr", "rtl"],
      control: { type: "radio" },
      description: "Direção da leitura",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Menubar>;

const ViewMenu = () => {
  const [bookmarks, setBookmarks] = useState(true);
  const [fullUrls, setFullUrls] = useState(false);

  return (
    <MenubarMenu>
      <MenubarTrigger>Exibir</MenubarTrigger>
      <MenubarContent>
        <MenubarCheckboxItem checked={bookmarks} onCheckedChange={setBookmarks}>
          Barra de favoritos
        </MenubarCheckboxItem>
        <MenubarCheckboxItem checked={fullUrls} onCheckedChange={setFullUrls}>
          URLs completas
        </MenubarCheckboxItem>
        <MenubarSeparator />
        <MenubarItem inset>
          Recarregar <MenubarShortcut>⌘R</MenubarShortcut>
        </MenubarItem>
        <MenubarItem inset disabled>
          Forçar recarga <MenubarShortcut>⇧⌘R</MenubarShortcut>
        </MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  );
};

const ProfilesMenu = () => {
  const [profile, setProfile] = useState("ana");

  return (
    <MenubarMenu>
      <MenubarTrigger>Perfis</MenubarTrigger>
      <MenubarContent>
        <MenubarLabel inset>Perfil ativo</MenubarLabel>
        <MenubarRadioGroup value={profile} onValueChange={setProfile}>
          <MenubarRadioItem value="ana">Ana</MenubarRadioItem>
          <MenubarRadioItem value="bruno">Bruno</MenubarRadioItem>
          <MenubarRadioItem value="carla">Carla</MenubarRadioItem>
        </MenubarRadioGroup>
        <MenubarSeparator />
        <MenubarItem inset>Editar perfis…</MenubarItem>
      </MenubarContent>
    </MenubarMenu>
  );
};

export const Default: Story = {
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>Arquivo</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarItem>
              <FilePlusIcon />
              Novo projeto <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              Nova janela <MenubarShortcut>⌘⇧N</MenubarShortcut>
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Compartilhar</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Copiar link</MenubarItem>
              <MenubarItem>E-mail</MenubarItem>
              <MenubarItem>Mensagem</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            <PrinterIcon />
            Imprimir… <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">
            <Trash2Icon />
            Excluir projeto
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Editar</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Desfazer <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Refazer <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Recortar</MenubarItem>
          <MenubarItem>Copiar</MenubarItem>
          <MenubarItem>Colar</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <ViewMenu />
      <ProfilesMenu />
    </Menubar>
  ),
};

export const CheckboxItems: Story = {
  render: (args) => (
    <Menubar {...args}>
      <ViewMenu />
    </Menubar>
  ),
};

export const RadioItems: Story = {
  render: (args) => (
    <Menubar {...args}>
      <ProfilesMenu />
    </Menubar>
  ),
};
