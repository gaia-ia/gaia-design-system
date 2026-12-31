const n=`/* -------------------- Barra -------------------- */

.menubar {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  height: var(--control);
  padding: var(--space-1);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--background);
  box-shadow: var(--shadow-xs);
}

.trigger {
  display: flex;
  align-items: center;
  padding: var(--space-1) var(--space-2);
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: 20px;
  outline: none;
  user-select: none;
  cursor: default;
}

.trigger:focus,
.trigger[data-state="open"] {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.trigger:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}

/* Menu aberto pela barra: mais largo que o padrão. */
.content[data-slot="menubar-content"] {
  min-width: 12rem;
}
`;export{n as default};
