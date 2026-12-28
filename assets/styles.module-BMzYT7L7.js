const n=`/* ContextMenuContent — floating menu panel */
.content {
  z-index: 50;
  max-height: var(--radix-context-menu-content-available-height);
  width: fit-content;
  min-width: 128px;
  transform-origin: var(--radix-context-menu-content-transform-origin);
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  padding: 4px;
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
}

.content[data-state="open"] {
  animation: contentShow var(--duration-fast) var(--ease-out);
}

.content[data-state="open"][data-side="bottom"] {
  animation: contentShowFromTop var(--duration-fast) var(--ease-out);
}

.content[data-state="open"][data-side="top"] {
  animation: contentShowFromBottom var(--duration-fast) var(--ease-out);
}

.content[data-state="open"][data-side="left"] {
  animation: contentShowFromRight var(--duration-fast) var(--ease-out);
}

.content[data-state="open"][data-side="right"] {
  animation: contentShowFromLeft var(--duration-fast) var(--ease-out);
}

.content[data-state="closed"] {
  overflow: hidden;
  animation: contentHide var(--duration-fast) var(--ease-in-out);
}

/* ContextMenuItem — interactive menu item */
.item {
  position: relative;
  display: flex;
  cursor: default;
  align-items: center;
  gap: 6px;
  border-radius: var(--radius-md);
  padding: 4px 6px;
  font-size: var(--text-sm);
  line-height: 1.25rem;
  outline: none;
  user-select: none;
}

.item:focus {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.item:not([data-variant="destructive"]):focus * {
  color: var(--accent-foreground);
}

.item[data-inset] {
  padding-left: 28px;
}

/* Destrutivo: texto e ícone em vermelho; no foco, fundo suave. */
.item[data-variant="destructive"] {
  color: var(--destructive);
}

.item[data-variant="destructive"] svg {
  color: var(--destructive);
}

.item[data-variant="destructive"]:focus {
  background-color: var(--destructive-soft);
  color: var(--destructive-soft-foreground);
}

.item[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

.item svg {
  pointer-events: none;
  flex-shrink: 0;
}

.item svg:not([class*='size-']) {
  width: 16px;
  height: 16px;
}

/* ContextMenuShortcut — keyboard hint span inside an item */
.shortcut {
  margin-left: auto;
  font-size: var(--text-xs);
  line-height: 1rem;
  letter-spacing: 0.1em;
  color: var(--muted-foreground);
}

.item:focus .shortcut {
  color: var(--accent-foreground);
}

/* ContextMenuCheckboxItem — checkable menu item */
.checkboxItem {
  position: relative;
  display: flex;
  cursor: default;
  align-items: center;
  gap: 6px;
  border-radius: var(--radius-md);
  padding-top: 4px;
  padding-bottom: 4px;
  padding-right: 32px;
  padding-left: 6px;
  font-size: var(--text-sm);
  line-height: 1.25rem;
  outline: none;
  user-select: none;
}

.checkboxItem:focus {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.checkboxItem:focus * {
  color: var(--accent-foreground);
}

.checkboxItem[data-inset] {
  padding-left: 28px;
}

.checkboxItem[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

.checkboxItem svg {
  pointer-events: none;
  flex-shrink: 0;
}

.checkboxItem svg:not([class*='size-']) {
  width: 16px;
  height: 16px;
}

/* ContextMenuRadioItem — radio-style menu item */
.radioItem {
  position: relative;
  display: flex;
  cursor: default;
  align-items: center;
  gap: 6px;
  border-radius: var(--radius-md);
  padding-top: 4px;
  padding-bottom: 4px;
  padding-right: 32px;
  padding-left: 6px;
  font-size: var(--text-sm);
  line-height: 1.25rem;
  outline: none;
  user-select: none;
}

.radioItem:focus {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.radioItem:focus * {
  color: var(--accent-foreground);
}

.radioItem[data-inset] {
  padding-left: 28px;
}

.radioItem[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

.radioItem svg {
  pointer-events: none;
  flex-shrink: 0;
}

.radioItem svg:not([class*='size-']) {
  width: 16px;
  height: 16px;
}

/* Indicator wrapper span inside checkbox/radio items */
.indicatorWrapper {
  pointer-events: none;
  position: absolute;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ContextMenuLabel — non-interactive group label */
.label {
  padding: 4px 6px;
  font-size: var(--text-xs);
  line-height: 1rem;
  font-weight: var(--font-weight-medium);
  color: var(--muted-foreground);
}

.label[data-inset] {
  padding-left: 28px;
}

/* ContextMenuSeparator — horizontal rule between groups */
.separator {
  margin: 4px -4px;
  height: 1px;
  background-color: var(--border);
}

/* ContextMenuSubTrigger — item that opens a sub-menu */
.subTrigger {
  display: flex;
  cursor: default;
  align-items: center;
  gap: 6px;
  border-radius: var(--radius-md);
  padding: 4px 6px;
  font-size: var(--text-sm);
  line-height: 1.25rem;
  outline: none;
  user-select: none;
}

.subTrigger:focus {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.subTrigger:not([data-variant="destructive"]):focus * {
  color: var(--accent-foreground);
}

.subTrigger[data-inset] {
  padding-left: 28px;
}

.subTrigger[data-state="open"] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.subTrigger svg {
  pointer-events: none;
  flex-shrink: 0;
}

.subTrigger svg:not([class*='size-']) {
  width: 16px;
  height: 16px;
}

/* ChevronRight icon in SubTrigger */
.chevron {
  margin-left: auto;
}

/* ContextMenuSubContent — sub-menu content panel */
.subContent {
  z-index: 50;
  width: fit-content;
  min-width: 96px;
  transform-origin: var(--radix-context-menu-content-transform-origin);
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  padding: 4px;
  color: var(--popover-foreground);
  box-shadow: var(--shadow-lg);
}

.subContent[data-state="open"] {
  animation: contentShow var(--duration-fast) var(--ease-out);
}

.subContent[data-state="open"][data-side="bottom"] {
  animation: contentShowFromTop var(--duration-fast) var(--ease-out);
}

.subContent[data-state="open"][data-side="top"] {
  animation: contentShowFromBottom var(--duration-fast) var(--ease-out);
}

.subContent[data-state="open"][data-side="left"] {
  animation: contentShowFromRight var(--duration-fast) var(--ease-out);
}

.subContent[data-state="open"][data-side="right"] {
  animation: contentShowFromLeft var(--duration-fast) var(--ease-out);
}

.subContent[data-state="closed"] {
  animation: contentHide var(--duration-fast) var(--ease-in-out);
}

/* ─── Animations ─── */
@keyframes contentShow {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes contentHide {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes contentShowFromTop {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(-8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes contentShowFromBottom {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

@keyframes contentShowFromRight {
  from {
    opacity: 0;
    transform: scale(0.95) translateX(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateX(0);
  }
}

@keyframes contentShowFromLeft {
  from {
    opacity: 0;
    transform: scale(0.95) translateX(-8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .content,
  .subContent {
    animation: none !important;
  }
}
`;export{n as default};
