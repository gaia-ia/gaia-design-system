/**
 * Lista dos componentes do site. Para incluir um: some a linha aqui e crie o
 * exemplo em `src/examples/<slug>.tsx`. Rota, busca, código, tokens e link
 * para o Storybook saem daqui.
 */

type Entry = {
  name: string;
  description: string;
  /** História usada no link, quando não segue o nome do componente. */
  story?: string;
};

const groups = {
  buttons: {
    title: "Botões",
    items: [
      {
        name: "Button",
        description: "Ação principal, secundária ou perigosa.",
      },
      {
        name: "ButtonGroup",
        description: "Botões colados que formam um conjunto.",
      },
      {
        name: "ButtonLink",
        description: "Antigo botão de link. Prefira o Button com asChild.",
        story: "buttonlink-deprecated",
      },
      { name: "Toggle", description: "Botão que fica ligado ou desligado." },
      {
        name: "ToggleGroup",
        description: "Escolha entre opções curtas, uma ou várias.",
      },
    ],
  },
  general: {
    title: "Geral",
    items: [
      { name: "Accordion", description: "Seções que abrem e fecham." },
      { name: "Alert", description: "Aviso fixo dentro da página." },
      {
        name: "AlertDialog",
        description: "Confirmação antes de uma ação sem volta.",
      },
      {
        name: "AspectRatio",
        description: "Mantém a proporção de imagem ou vídeo.",
      },
      { name: "Avatar", description: "Foto ou iniciais de uma pessoa." },
      { name: "Badge", description: "Etiqueta curta de situação ou tipo." },
      { name: "Breadcrumb", description: "Caminho até a página atual." },
      {
        name: "Calendar",
        description: "Mês inteiro para escolher uma data ou período.",
        story: "",
      },
      { name: "Card", description: "Superfície que agrupa um assunto." },
      { name: "Carousel", description: "Itens que passam para o lado." },
      { name: "Charts", description: "Gráficos com as cores do tema." },
      { name: "Collapsible", description: "Um trecho que abre e fecha." },
      { name: "Command", description: "Busca de ações pelo teclado." },
      { name: "ContextMenu", description: "Menu do botão direito." },
      { name: "Dialog", description: "Janela sobre a página." },
      {
        name: "Drawer",
        description: "Painel que sobe da borda e fecha arrastando.",
      },
      { name: "DropdownMenu", description: "Menu que abre de um botão." },
      { name: "Empty", description: "O que mostrar quando não há nada." },
      { name: "HoverCard", description: "Prévia ao passar o mouse." },
      { name: "Kbd", description: "Tecla ou atalho de teclado." },
      { name: "Menubar", description: "Barra de menus, como em um editor." },
      {
        name: "Modal",
        description: "Janela pronta, com título e botões já no lugar.",
      },
      {
        name: "NavigationMenu",
        description: "Navegação do topo, com painéis.",
      },
      { name: "Pagination", description: "Troca de página em listas longas." },
      { name: "Popover", description: "Conteúdo solto ao lado de um botão." },
      { name: "ProgressBar", description: "Quanto falta para terminar." },
      { name: "Resizable", description: "Painéis com divisória que arrasta." },
      { name: "ScrollArea", description: "Área com rolagem própria." },
      { name: "Separator", description: "Linha entre dois conteúdos." },
      { name: "Sheet", description: "Painel lateral sobre a página." },
      {
        name: "Sidebar",
        description: "Menu lateral em partes, para montar como quiser.",
      },
      { name: "Skeleton", description: "Forma do conteúdo que vai chegar." },
      { name: "Spinner", description: "Espera curta, sem prazo." },
      { name: "Table", description: "Dados em linhas e colunas." },
      { name: "Tabs", description: "Conteúdos que dividem o mesmo lugar." },
      { name: "Toaster", description: "Aviso rápido que some sozinho." },
      {
        name: "Tooltip",
        description: "Dica curta ao focar ou passar o mouse.",
      },
    ],
  },
  inputs: {
    title: "Campos",
    items: [
      { name: "Checkbox", description: "Marcar uma ou mais opções." },
      {
        name: "ColorPicker",
        description: "Escolha de cor, com transparência.",
      },
      { name: "Combobox", description: "Lista de opções com busca." },
      { name: "DatePicker", description: "Campo de data ou período." },
      {
        name: "Field",
        description: "Rótulo, dica e erro em volta de qualquer campo.",
      },
      { name: "FileUpload", description: "Envio de arquivos, com arrastar." },
      { name: "Input", description: "Texto de uma linha." },
      {
        name: "InputGroup",
        description: "Campo com ícone, texto ou botão junto.",
      },
      { name: "InputOTP", description: "Código de verificação." },
      { name: "Label", description: "Nome de um campo." },
      { name: "Multicheck", description: "Várias escolhas em uma lista." },
      { name: "NativeSelect", description: "Lista do próprio navegador." },
      { name: "RadioInput", description: "Uma escolha entre poucas." },
      { name: "Select", description: "Uma escolha em uma lista." },
      { name: "Slider", description: "Valor ou faixa em uma régua." },
      { name: "Switch", description: "Liga e desliga na hora." },
      { name: "Textarea", description: "Texto de várias linhas." },
    ],
  },
  typography: {
    title: "Texto",
    items: [
      { name: "Body", description: "Texto corrido, legenda e rótulo." },
      { name: "Title", description: "Títulos, do maior ao menor." },
    ],
  },
} satisfies Record<string, { title: string; items: Entry[] }>;

export type CatalogItem = {
  name: string;
  slug: string;
  description: string;
  group: string;
  /** Pasta em `packages/ui/src`. */
  folder: string;
  /** Id da página no Storybook; vazio quando não há uma. */
  storyId: string;
};

const toSlug = (name: string) =>
  name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();

export const catalogGroups = Object.entries(groups).map(
  ([category, { title, items }]) => ({
    title,
    items: (items as Entry[]).map(
      ({ name, description, story = name.toLowerCase() }): CatalogItem => ({
        name,
        slug: toSlug(name),
        description,
        group: title,
        folder: `${category}/${name}`,
        storyId: story && `components-${category}-${story}--docs`,
      }),
    ),
  }),
);

export const catalog = catalogGroups.flatMap((group) => group.items);

export const findComponent = (slug = "") =>
  catalog.find((item) => item.slug === slug);
