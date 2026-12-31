const n=`.root {
  display: flex;
  gap: var(--space-2);
}

.root[data-orientation="horizontal"] {
  flex-direction: column;
}

.list {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-lg);
  padding: 3px;
  color: var(--muted-foreground);
}

/* Seletor segmentado: trilho \`muted\` e a aba ativa como pílula por cima. */
.list[data-variant="default"] {
  background: var(--muted);
}

.list[data-variant="line"] {
  gap: var(--space-1);
  border-radius: 0;
  background: transparent;
}

.root[data-orientation="horizontal"] .list {
  height: var(--control);
}

.root[data-orientation="vertical"] .list {
  height: fit-content;
  flex-direction: column;
}

.trigger {
  position: relative;
  display: inline-flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: var(--space-1-5);
  height: calc(100% - 1px);
  white-space: nowrap;
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  padding: var(--space-1) var(--space-2);
  background: transparent;
  color: var(--muted-foreground);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition:
    color var(--duration-normal) var(--ease-out),
    background-color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-normal) var(--ease-out),
    opacity var(--duration-normal) var(--ease-out);
}

.root[data-orientation="vertical"] .trigger {
  width: 100%;
  justify-content: flex-start;
}

.trigger:hover {
  color: var(--foreground);
}

.trigger:disabled {
  pointer-events: none;
  cursor: not-allowed;
  opacity: 0.5;
}

.trigger:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger[data-state="active"] {
  background: var(--background);
  color: var(--foreground-strong);
}

.list[data-variant="default"] .trigger[data-state="active"] {
  box-shadow: var(--shadow-xs);
}

.list[data-variant="line"] .trigger {
  background: transparent;
}

.list[data-variant="line"] .trigger[data-state="active"] {
  background: transparent;
  box-shadow: none;
}

.trigger::after {
  content: "";
  position: absolute;
  background: var(--foreground-strong);
  opacity: 0;
  transition: opacity var(--duration-normal) var(--ease-out);
  height: 2px;
  width: 100%;
}

.root[data-orientation="horizontal"] .trigger::after {
  left: 0;
  right: 0;
  bottom: -5px;
  height: 2px;
}

.root[data-orientation="vertical"] .trigger::after {
  top: 0;
  bottom: 0;
  right: -0.25rem;
  width: 2px;
  height: 100%;
}

.list[data-variant="line"] .trigger[data-state="active"]::after {
  opacity: 1;
}

.trigger svg {
  pointer-events: none;
  flex-shrink: 0;
}

.trigger svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

.content {
  flex: 1;
  outline: none;
  font-size: var(--text-sm);
}

.content:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}
`;export{n as default};
