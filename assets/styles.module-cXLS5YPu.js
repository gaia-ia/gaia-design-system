const n=`.kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  width: fit-content;
  min-width: 1.25rem;
  height: 1.25rem;
  padding-inline: var(--space-1);
  border-radius: var(--radius-sm);
  background: var(--muted);
  color: var(--muted-foreground);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

.kbd svg:not([class*="size-"]) {
  width: 0.75rem;
  height: 0.75rem;
}

/* Dentro do tooltip (superfície invertida). */
[data-slot="tooltip-content"] .kbd {
  background: color-mix(in oklab, var(--background) 20%, transparent);
  color: var(--background);
}

.kbdGroup {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-family: var(--font-sans);
}
`;export{n as default};
