---
"@gaia-dev/ui": major
---

Componentes refeitos sobre os tokens shadcn do `@gaia-dev/theme` 3: nenhuma cor, raio, sombra ou fonte fixa no CSS. API alinhada ao shadcn/ui e componentes novos (Alert, AlertDialog, AspectRatio, Collapsible, Field, HoverCard, InputGroup, InputOTP, Kbd, Label, Menubar, NativeSelect, NavigationMenu, Separator, Spinner, Toaster, Toggle, ToggleGroup). Requer `@gaia-dev/theme` 3.

Quebras para quem vem da v5:

- `Tooltip` agora é Radix (`TooltipProvider`, `TooltipTrigger`, `TooltipContent`); saíram `text`, `anchorSelect`, `place` e `color`. `react-tooltip` saiu das dependências.
- `Sidebar` refeita em partes, como no shadcn/ui: `SidebarProvider`, `Sidebar` (`collapsible` "icon" | "offcanvas" | "none", `side`), `SidebarTrigger`, `SidebarInset`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarSeparator`, `SidebarGroup*`, `SidebarMenu*` (com `SidebarMenuBadge` e `SidebarMenuSub*`) e o hook `useSidebar`. A API antiga por props (`sections`, `user`, `language`, `linkAs`…) saiu. `SidebarUserMenu` mostra a pessoa logada e abre um menu com os itens passados como `children`, mais "Tema" e "Sair". No celular a sidebar vira um `Sheet`.
- `Divider` saiu: use `Separator` (mesmas props `orientation` e `decorative`). A prop `color` não existe mais; a cor vem de `--border`.
- `Badge`: `default` passa a ser a cor primária e `secondary` o neutro; `destructive` fica sólido. Novas variantes `success`, `warning`, `info`.
- `Button`: raio `--radius-md` em todos os tamanhos; `destructive` sólido.
- `Input`: 36px de altura. `Select` abre em modo popper com check no item.
- `Dialog`: `max-width` de 32rem a partir de 640px. `Command` deixa de ser `position: absolute`.
- `Pagination`: Prev/Next com `size="icon"`; textos acessíveis em português.
- `ButtonGroupItem` não envolve mais os filhos em `<Body>`.
- Novas partes compostas: `Card*`, `Select*`, `ButtonGroup`/`ButtonGroupText`/`ButtonGroupSeparator`, `Progress`.

Novo em `Body` e `Title`: a prop `tone` (`strong`, `default`, `soft`, `muted`, `subtle`) escolhe o tom na hierarquia de texto do tema.
