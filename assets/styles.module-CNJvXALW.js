const n=`.wrapper {
  position: relative;
  width: fit-content;
}

.wrapper:has(select:disabled) {
  opacity: 0.5;
}

/* Mesmo visual do Input: borda --input, fundo transparente, foco --ring. */
.select {
  width: 100%;
  min-width: 0;
  height: var(--control);
  margin: 0;
  padding: 7px 36px 7px var(--space-3);
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-field);
  line-height: 20px;
  appearance: none;
  outline: none;
  cursor: pointer;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.select:hover {
  border-color: var(--input-hover);
}

.select:focus-visible {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.select[aria-invalid="true"] {
  border-color: var(--destructive);
}

.select[aria-invalid="true"]:focus-visible {
  outline-color: var(--destructive);
}

.select:disabled {
  pointer-events: none;
  cursor: not-allowed;
}

.select[data-size="sm"] {
  height: var(--control-sm);
  padding-block: var(--space-1);
}

/* A lista aberta segue o tema (no modo escuro, o fundo do sistema é claro). */
.option {
  background-color: var(--popover);
  color: var(--popover-foreground);
}

.icon {
  position: absolute;
  top: 50%;
  right: 14px;
  width: 16px;
  height: 16px;
  /* Sem a opacidade 0,5 do shadcn: a seta precisa de 3:1 (WCAG 1.4.11). */
  color: var(--foreground-subtle);
  pointer-events: none;
  user-select: none;
  transform: translateY(-50%);
}
`;export{n as default};
