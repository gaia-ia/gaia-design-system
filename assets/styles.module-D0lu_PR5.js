const n=`.toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--foreground);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  outline: none;
  user-select: none;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out);
}

.toggle:hover {
  background: var(--muted);
  color: var(--muted-foreground);
}

.toggle:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.toggle:disabled {
  pointer-events: none;
  opacity: 0.5;
}

/* Ligado: fundo suave da cor principal e contorno cheio, para não se confundir
   com o hover. A classe repetida vence as variantes e o ToggleGroup. */
.toggle.toggle[data-state="on"] {
  background: var(--primary-soft);
  color: var(--primary-soft-foreground);
  box-shadow: inset 0 0 0 1px var(--primary);
}

.toggle[aria-invalid="true"] {
  border-color: var(--destructive);
}

.toggle svg {
  flex-shrink: 0;
  pointer-events: none;
}

.toggle svg:not([class*="size-"]) {
  width: var(--icon);
  height: var(--icon);
}

/* -------------------- Variantes -------------------- */

.variantDefault {
  background: transparent;
}

/* Contorno com a mesma borda dos campos. */
.variantOutline {
  border-color: var(--input);
  box-shadow: var(--shadow-xs);
}

.variantOutline:hover {
  border-color: var(--input-hover);
  background: var(--accent);
  color: var(--accent-foreground);
}

/* -------------------- Tamanhos -------------------- */

.sizeDefault {
  height: var(--control);
  min-width: var(--control);
  padding-inline: var(--space-2);
}

.sizeSm {
  height: var(--control-sm);
  min-width: var(--control-sm);
  padding-inline: var(--space-1-5);
}

.sizeLg {
  height: var(--control-lg);
  min-width: var(--control-lg);
  padding-inline: 10px;
}
`;export{n as default};
