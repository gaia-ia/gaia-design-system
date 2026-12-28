const n=`.toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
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

.toggle[data-state="on"] {
  background: var(--accent);
  color: var(--accent-foreground);
}

.toggle[aria-invalid="true"] {
  border-color: var(--destructive);
}

.toggle svg {
  flex-shrink: 0;
  pointer-events: none;
}

.toggle svg:not([class*="size-"]) {
  width: 16px;
  height: 16px;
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
  height: 36px;
  min-width: 36px;
  padding-inline: 8px;
}

.sizeSm {
  height: 32px;
  min-width: 32px;
  padding-inline: 6px;
}

.sizeLg {
  height: 40px;
  min-width: 40px;
  padding-inline: 10px;
}
`;export{n as default};
