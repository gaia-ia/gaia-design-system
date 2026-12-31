const n=`/* Sidebar em partes, no modelo do shadcn/ui. Cores só dos tokens --sidebar-*.
   As larguras são variáveis: troque no \`style\` do SidebarProvider. */

/* -------------------- Layout -------------------- */

.wrapper {
  --sidebar-width: 16rem;
  --sidebar-width-icon: 3.25rem;

  display: flex;
  width: 100%;
  min-height: 100svh;
}

.inset {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  background-color: var(--background);
  color: var(--foreground);
}

/* -------------------- Sidebar (desktop) -------------------- */

.sidebar {
  position: sticky;
  top: 0;
  flex-shrink: 0;
  width: var(--sidebar-width);
  height: 100svh;
  overflow: hidden;
  border-right: 1px solid var(--sidebar-border);
  background-color: var(--sidebar);
  color: var(--sidebar-foreground);
  font-family: var(--font-sans);
  transition: width var(--duration-slow) var(--ease-out);
}

/* \`order\`: vai para a direita mesmo escrita antes do SidebarInset. */
.sidebar[data-side="right"] {
  order: 1;
  border-right: 0;
  border-left: 1px solid var(--sidebar-border);
}

.sidebar[data-collapsible="icon"] {
  width: var(--sidebar-width-icon);
}

.sidebar[data-collapsible="offcanvas"] {
  width: 0;
  border-width: 0;
  /* Fora da tela, os itens também saem da navegação por teclado. */
  visibility: hidden;
  transition:
    width var(--duration-slow) var(--ease-out),
    visibility 0s linear var(--duration-slow);
}

.inner {
  display: flex;
  flex-direction: column;
  /* Largura fixa: ao recolher, o conteúdo é cortado em vez de se espremer. */
  width: var(--sidebar-width);
  height: 100%;
}

.sidebar[data-collapsible="icon"] .inner {
  width: var(--sidebar-width-icon);
}

/* -------------------- Sidebar (celular: Sheet) -------------------- */

/* [data-side] para vencer a largura padrão do Sheet. */
.mobile[data-side] {
  width: var(--sidebar-width, 18rem);
  max-width: 85vw;
  padding: 0;
  gap: 0;
  border-color: var(--sidebar-border);
  background-color: var(--sidebar);
  color: var(--sidebar-foreground);
}

.mobile .inner {
  width: 100%;
}

.mobile[data-mobile-size="full"] {
  width: 100%;
  max-width: none;
  border: 0;
}

/* Espaço do botão de fechar, no canto do painel. */
.mobile[data-mobile-size="full"] .header {
  padding-right: 3.5rem;
}

.mobile[data-mobile-size="full"] .inner:not(:has(> .header)) {
  padding-top: 3rem;
}

/* -------------------- Partes -------------------- */

.header,
.footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-2);
}

.header {
  padding-top: var(--space-3);
}

.separator {
  margin-inline: var(--space-2);
  background-color: var(--sidebar-border);
}

/* [data-slot] para vencer o width: 100% do Separator, que somado à margem
   passaria da borda. */
.separator[data-slot][data-orientation="horizontal"] {
  width: auto;
}

.content {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: var(--space-2);
  min-height: 0;
  overflow-y: auto;
}

.sidebar[data-collapsible="icon"] .content {
  overflow: hidden;
}

.group {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  padding: var(--space-2);
}

.groupLabel {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 2rem;
  padding-inline: var(--space-2);
  border-radius: var(--radius-md);
  color: color-mix(in srgb, var(--sidebar-foreground) 80%, transparent);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
  outline: none;
  transition:
    margin var(--duration-slow) var(--ease-out),
    opacity var(--duration-slow) var(--ease-out);
}

/* Recolhida: o título sobe e some, sem pular o layout. */
.sidebar[data-collapsible="icon"] .groupLabel {
  margin-top: -2rem;
  opacity: 0;
}

.groupContent {
  width: 100%;
  font-size: var(--text-sm);
}

/* -------------------- Menu -------------------- */

.menu {
  display: flex;
  flex-direction: column;
  gap: var(--space-0-5);
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.menuItem {
  position: relative;
}

.menuButton {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  width: 100%;
  height: 2.25rem;
  padding: 0 10px;
  overflow: hidden;
  border: 0;
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--sidebar-foreground);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  text-align: left;
  text-decoration: none;
  outline: none;
  cursor: pointer;
  transition:
    width var(--duration-slow) var(--ease-out),
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out);
}

.menuButton > svg {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
}

.menuButton > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.menuButton:hover,
.menuButton[data-state="open"] {
  background-color: var(--sidebar-accent);
  color: var(--sidebar-accent-foreground);
}

/* Só pelo teclado (links não ganham foco no hover). */
.menuButton:focus-visible {
  outline: var(--ring-width) solid var(--sidebar-ring);
  outline-offset: calc(var(--ring-width) * -1);
}

/* Ativo: \`isActive\` ou o \`aria-current\` que o NavLink do router já põe. */
.menuButton[data-active="true"],
.menuButton[aria-current="page"] {
  background-color: var(--sidebar-primary);
  color: var(--sidebar-primary-foreground);
  font-weight: var(--font-weight-semibold);
}

.menuButton:disabled,
.menuButton[aria-disabled="true"] {
  pointer-events: none;
  opacity: 0.5;
}

.menuButton[data-size="sm"] {
  height: 1.75rem;
  font-size: var(--text-xs);
}

.menuButton[data-size="lg"] {
  height: 3rem;
  padding-inline: var(--space-2);
}

/* Recolhida: só o ícone, centralizado. */
.sidebar[data-collapsible="icon"] .menuButton {
  width: 2.25rem;
  height: 2.25rem;
  padding: 0 10px;
}

.sidebar[data-collapsible="icon"] .menuButton[data-size="lg"] {
  padding: 0 var(--space-0-5);
}

/* Com etiqueta à direita, o texto não passa por baixo dela. */
.menuItem:has(> .menuBadge) > .menuButton {
  padding-right: 2rem;
}

.menuBadge {
  position: absolute;
  top: 50%;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding-inline: var(--space-1);
  border-radius: var(--radius-sm);
  background: var(--primary-soft);
  color: var(--primary-soft-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-semibold);
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  transform: translateY(-50%);
}

.menuButton[data-active="true"] ~ .menuBadge,
.menuButton[aria-current="page"] ~ .menuBadge {
  background: color-mix(
    in srgb,
    var(--sidebar-primary-foreground) 22%,
    transparent
  );
  color: var(--sidebar-primary-foreground);
}

.sidebar[data-collapsible="icon"] .menuBadge {
  display: none;
}

.sidebar[data-collapsible="icon"] .menuItem:has(> .menuBadge) > .menuButton {
  padding-right: 10px;
}

/* -------------------- Subitens -------------------- */

.menuSub {
  display: flex;
  flex-direction: column;
  gap: var(--space-0-5);
  min-width: 0;
  margin: var(--space-0-5) 0 var(--space-0-5) 18px;
  padding: var(--space-0-5) 0 var(--space-0-5) 10px;
  border-left: 1px solid var(--sidebar-border);
  list-style: none;
}

.sidebar[data-collapsible="icon"] .menuSub {
  display: none;
}

.menuSubItem {
  position: relative;
}

.menuSubButton {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: 1.75rem;
  min-width: 0;
  padding-inline: var(--space-2);
  overflow: hidden;
  border-radius: var(--radius-md);
  color: var(--sidebar-foreground);
  font-size: var(--text-sm);
  text-decoration: none;
  outline: none;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out);
}

.menuSubButton[data-size="sm"] {
  font-size: var(--text-xs);
}

.menuSubButton > svg {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
}

.menuSubButton:hover {
  background-color: var(--sidebar-accent);
  color: var(--sidebar-accent-foreground);
}

.menuSubButton:focus-visible {
  outline: var(--ring-width) solid var(--sidebar-ring);
  outline-offset: calc(var(--ring-width) * -1);
}

.menuSubButton[data-active="true"],
.menuSubButton[aria-current="page"] {
  background-color: var(--sidebar-accent);
  color: var(--sidebar-accent-foreground);
  font-weight: var(--font-weight-semibold);
}

/* -------------------- SidebarUserMenu -------------------- */

.avatar {
  display: inline-flex;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  overflow: hidden;
  border-radius: var(--radius-full);
}

.avatarFallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: var(--primary-soft);
  color: var(--primary-soft-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-bold);
}

.userText {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  line-height: var(--leading-tight);
}

.userName,
.userDescription {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.userName {
  font-weight: var(--font-weight-semibold);
}

.userDescription {
  color: var(--muted-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-normal);
}

.menuButton > .userChevron {
  margin-left: auto;
  color: var(--muted-foreground);
}

.userMenu {
  min-width: 14rem;
}

.userMenuLabel {
  display: flex;
  flex-direction: column;
  gap: var(--space-0-5);
  color: var(--foreground-strong);
}

/* -------------------- Utilidades -------------------- */

.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .sidebar,
  .sidebar[data-collapsible="offcanvas"],
  .groupLabel,
  .menuButton {
    transition: none;
  }
}
`;export{n as default};
