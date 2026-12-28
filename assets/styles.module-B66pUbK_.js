const n=`/* Painéis flutuantes: menu e submenu. */
.content,
.subContent {
  z-index: 50;
  width: fit-content;
  min-width: 8rem;
  padding: 0.25rem;
  overflow-x: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--popover);
  color: var(--popover-foreground);
  font-family: var(--font-sans);
  box-shadow: var(--shadow-md);
  transform-origin: var(--radix-dropdown-menu-content-transform-origin);
}

.content {
  max-height: var(--radix-dropdown-menu-content-available-height);
  overflow-y: auto;
}

.subContent {
  box-shadow: var(--shadow-lg);
}

.content[data-state="open"],
.subContent[data-state="open"] {
  animation: menuIn var(--duration-fast) var(--ease-out);
}

.content[data-state="closed"],
.subContent[data-state="closed"] {
  overflow: hidden;
  animation: menuOut var(--duration-fast) var(--ease-out);
}

/* Itens: comum a item, checkbox, radio e subtrigger. */
.item,
.checkboxItem,
.radioItem,
.subTrigger {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.5rem;
  border-radius: var(--radius-sm);
  color: inherit;
  font-size: var(--text-sm);
  line-height: var(--leading-tight);
  /* Item com asChild num <a>: sem o sublinhado de link. */
  text-decoration: none;
  outline: none;
  cursor: default;
  user-select: none;
}

.item:focus,
.checkboxItem:focus,
.radioItem:focus,
.subTrigger:focus,
.subTrigger[data-state="open"] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.item[data-inset],
.subTrigger[data-inset],
.label[data-inset] {
  padding-left: 2rem;
}

/* Checkbox e radio: o indicador fica à esquerda, como no shadcn. */
.checkboxItem,
.radioItem {
  padding-left: 2rem;
}

.item[data-disabled],
.checkboxItem[data-disabled],
.radioItem[data-disabled],
.subTrigger[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

.item svg,
.checkboxItem svg,
.radioItem svg,
.subTrigger svg {
  pointer-events: none;
  flex-shrink: 0;
}

.item svg:not([class*="size-"]),
.checkboxItem svg:not([class*="size-"]),
.subTrigger svg:not([class*="size-"]) {
  width: 1rem;
  height: 1rem;
}

.item:not([data-variant="destructive"]) svg:not([class*="text-"]) {
  color: var(--muted-foreground);
}

.item[data-variant="destructive"],
.item[data-variant="destructive"] svg {
  color: var(--destructive);
}

.item[data-variant="destructive"]:focus {
  background-color: var(--destructive-soft);
  color: var(--destructive-soft-foreground);
}

.indicatorWrapper {
  position: absolute;
  left: 0.5rem;
  display: flex;
  width: 0.875rem;
  height: 0.875rem;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.radioDot {
  width: 0.5rem;
  height: 0.5rem;
  fill: currentColor;
}

.shortcut {
  margin-left: auto;
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
  color: var(--muted-foreground);
}

.label {
  padding: 0.375rem 0.5rem;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  color: var(--foreground-strong);
}

.separator {
  height: 1px;
  margin: 0.25rem -0.25rem;
  background-color: var(--border);
}

.chevron {
  margin-left: auto;
}

@keyframes menuIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes menuOut {
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .content[data-state],
  .subContent[data-state] {
    animation: none;
  }
}
`;export{n as default};
