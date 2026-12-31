const n=`/* -------------------- Raiz e lista -------------------- */

.root {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  max-width: max-content;
}

.list {
  display: flex;
  flex: 1;
  /* Em tela estreita os itens descem de linha em vez de sair da tela. */
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Só sem viewport: o conteúdo se posiciona embaixo do próprio item. Com
   viewport, um item posicionado zera o offsetLeft do gatilho e o
   NavigationMenuIndicator fica preso no primeiro item. */
.root[data-viewport="false"] .item {
  position: relative;
}

/* -------------------- Gatilho (também navigationMenuTriggerStyle) -------------------- */

.trigger {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: max-content;
  height: var(--control);
  padding: var(--space-2) var(--space-4);
  border: 0;
  border-radius: var(--radius-md);
  background-color: var(--background);
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: 20px;
  text-decoration: none;
  outline: none;
  cursor: pointer;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out);
}

.trigger:hover,
.trigger:focus {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.trigger[data-state="open"] {
  background-color: color-mix(in oklab, var(--accent) 50%, transparent);
  color: var(--accent-foreground);
}

.trigger[data-state="open"]:hover,
.trigger[data-state="open"]:focus {
  background-color: var(--accent);
}

.trigger:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger:disabled,
.trigger[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

.chevron {
  position: relative;
  top: 1px;
  width: 12px;
  height: 12px;
  margin-left: var(--space-1);
  transition: transform var(--duration-slow) var(--ease-out);
}

.trigger[data-state="open"] .chevron {
  transform: rotate(180deg);
}

/* -------------------- Conteúdo -------------------- */

.content {
  top: 0;
  left: 0;
  width: 100%;
  padding: var(--space-2) 10px var(--space-2) var(--space-2);
}

@media (min-width: 768px) {
  .content {
    position: absolute;
    width: auto;
  }
}

/* Troca de item: o conteúdo desliza na direção do novo item. */
.content[data-motion="from-start"] {
  animation: enterFromStart var(--duration-slow) var(--ease-out);
}

.content[data-motion="from-end"] {
  animation: enterFromEnd var(--duration-slow) var(--ease-out);
}

.content[data-motion="to-start"] {
  animation: exitToStart var(--duration-slow) var(--ease-out);
}

.content[data-motion="to-end"] {
  animation: exitToEnd var(--duration-slow) var(--ease-out);
}

/* Sem viewport: cada conteúdo é um popover embaixo do próprio item. */
.root[data-viewport="false"] .content {
  top: 100%;
  margin-top: var(--space-1-5);
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
}

.root[data-viewport="false"] .content[data-state="open"] {
  animation: zoomIn var(--duration-normal) var(--ease-out);
}

.root[data-viewport="false"] .content[data-state="closed"] {
  animation: zoomOut var(--duration-normal) var(--ease-in-out);
}

/* -------------------- Viewport -------------------- */

.viewportPosition {
  position: absolute;
  top: 100%;
  /* Definida pelo NavigationMenuViewport: início do gatilho aberto. */
  left: var(--navigation-menu-viewport-left, 0);
  z-index: var(--z-overlay);
  transition: left var(--duration-slow) var(--ease-out);
  isolation: isolate;
  display: flex;
  justify-content: center;
}

/* Tela estreita: o painel ocupa a largura do menu, e não a do conteúdo. */
@media (max-width: 767.98px) {
  .viewportPosition {
    right: 0;
    left: 0;
  }
}

.viewport {
  position: relative;
  width: 100%;
  height: var(--radix-navigation-menu-viewport-height);
  margin-top: var(--space-1-5);
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
  transform-origin: top center;
  transition:
    width var(--duration-slow) var(--ease-out),
    height var(--duration-slow) var(--ease-out);
}

@media (min-width: 768px) {
  .viewport {
    width: var(--radix-navigation-menu-viewport-width);
  }
}

.viewport[data-state="open"] {
  animation: zoomIn var(--duration-normal) var(--ease-out);
}

.viewport[data-state="closed"] {
  animation: zoomOut var(--duration-normal) var(--ease-in-out);
}

/* -------------------- Link -------------------- */

.link {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-2);
  border-radius: var(--radius-sm);
  color: inherit;
  font-size: var(--text-sm);
  text-decoration: none;
  outline: none;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out);
}

.link:hover,
.link:focus {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.link[data-active] {
  background-color: color-mix(in oklab, var(--accent) 50%, transparent);
  color: var(--accent-foreground);
}

.link[data-active]:hover,
.link[data-active]:focus {
  background-color: var(--accent);
}

.link:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: calc(var(--ring-width) * -1);
}

.link svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

.link svg:not([class*="text-"]) {
  color: var(--muted-foreground);
}

/* -------------------- Indicador -------------------- */

.indicator {
  top: 100%;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 6px;
  overflow: hidden;
  transition: transform var(--duration-normal) var(--ease-out);
}

.indicator[data-state="visible"] {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}

.indicator[data-state="hidden"] {
  animation: fadeOut var(--duration-normal) var(--ease-in-out);
}

/* Sem viewport o item é posicionado (o Radix leria offsetLeft 0) e o
   popover já abre colado no próprio item: a seta não tem função. */
.root[data-viewport="false"] .indicator {
  display: none;
}

.indicatorArrow {
  position: relative;
  top: 60%;
  width: 8px;
  height: 8px;
  border-top-left-radius: var(--radius-xs);
  background-color: var(--border);
  box-shadow: var(--shadow-md);
  transform: rotate(45deg);
}

/* -------------------- Animações -------------------- */

@keyframes enterFromStart {
  from {
    opacity: 0;
    transform: translateX(-13rem);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes enterFromEnd {
  from {
    opacity: 0;
    transform: translateX(13rem);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes exitToStart {
  from {
    opacity: 1;
    transform: translateX(0);
  }

  to {
    opacity: 0;
    transform: translateX(-13rem);
  }
}

@keyframes exitToEnd {
  from {
    opacity: 1;
    transform: translateX(0);
  }

  to {
    opacity: 0;
    transform: translateX(13rem);
  }
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes zoomOut {
  from {
    opacity: 1;
    transform: scale(1);
  }

  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .content[data-motion],
  .root[data-viewport="false"] .content[data-state],
  .viewport[data-state],
  .indicator[data-state] {
    animation: none;
  }

  .viewportPosition,
  .viewport,
  .chevron {
    transition: none;
  }
}
`;export{n as default};
