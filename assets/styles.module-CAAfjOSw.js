const n=`.command {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--popover);
  color: var(--popover-foreground);
}

.dialogContent {
  overflow: hidden;
  padding: 0;
}

/* No dialog, o campo fica mais alto e o X (botão de 2rem) fica centralizado
   na mesma linha dele, sem cobrir o texto. */
.dialogContent .commandInputWrapper {
  height: 3rem;
  padding-right: 3rem;
}

.dialogContent > [data-slot="dialog-close"] {
  top: var(--space-1-5);
  right: var(--space-1-5);
}

.commandInputWrapper {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  height: var(--control);
  padding: 0 var(--space-3);
  border-bottom: 1px solid var(--border);
}

/* O campo não tem borda própria: o foco aparece na linha de baixo. */
.commandInputWrapper:focus-within {
  border-bottom-color: var(--ring);
  box-shadow: inset 0 -1px 0 var(--ring);
}

.searchIcon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  color: var(--muted-foreground);
}

.commandInput {
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--popover-foreground);
  font-size: var(--text-field);
  outline: none;
}

.commandInput::placeholder {
  color: var(--muted-foreground);
}

.commandInput:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.commandList {
  max-height: 300px;
  overflow-y: auto;
  overflow-x: hidden;
  scroll-padding-block: 0.25rem;
}

.commandEmpty {
  padding-block: var(--space-6);
  text-align: center;
  font-size: var(--text-sm);
  color: var(--muted-foreground);
}

.commandGroup {
  padding: var(--space-1);
  overflow: hidden;
  color: var(--foreground);
}

.commandGroup :global([cmdk-group-heading]) {
  padding: var(--space-1-5) var(--space-2);
  color: var(--muted-foreground);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
}

.commandItem {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-1-5) var(--space-2);
  border-radius: var(--radius-sm);
  font-size: var(--text-sm);
  outline: none;
  cursor: default;
  user-select: none;
}

/* Item selecionado (mouse ou setas): só o fundo de destaque, como no shadcn. */
.commandItem[data-selected="true"] {
  background: var(--accent);
  color: var(--accent-foreground);
}

.commandItem[data-disabled="true"] {
  pointer-events: none;
  opacity: 0.5;
}

.commandItem :global(svg) {
  pointer-events: none;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  color: var(--muted-foreground);
}

.commandShortcut {
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: var(--text-xs);
  letter-spacing: 0.1em;
}

.commandScoped {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius-md);
}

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

.commandSeparator {
  height: 1px;
  margin-inline: calc(var(--space-1) * -1);
  background: var(--border);
}
`;export{n as default};
