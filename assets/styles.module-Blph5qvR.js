const n=`.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: fit-content;
  flex-shrink: 0;
  gap: var(--space-1);
  overflow: hidden;

  padding: var(--space-0-5) var(--space-2);
  border: 1px solid transparent;
  border-radius: var(--radius-md);

  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-normal);
  white-space: nowrap;
  text-decoration: none;

  outline: none;
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.badge > svg {
  width: 0.75rem;
  height: 0.75rem;
  pointer-events: none;
}

.badge:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.badge[aria-invalid="true"] {
  border-color: var(--destructive);
}

/* -------------------- Variantes do shadcn -------------------- */

.badge[data-variant="default"] {
  background: var(--primary);
  color: var(--primary-foreground);
}
a.badge[data-variant="default"]:hover {
  background: var(--primary-hover);
}

.badge[data-variant="secondary"] {
  background: var(--secondary);
  color: var(--secondary-foreground);
}
a.badge[data-variant="secondary"]:hover {
  background: var(--secondary-hover);
}

.badge[data-variant="destructive"] {
  background: var(--destructive);
  color: var(--destructive-foreground);
}
a.badge[data-variant="destructive"]:hover {
  background: var(--destructive-hover);
}

.badge[data-variant="outline"] {
  border-color: var(--border);
  background: transparent;
  color: var(--foreground);
}
a.badge[data-variant="outline"]:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}

.badge[data-variant="ghost"] {
  background: transparent;
  color: inherit;
}
a.badge[data-variant="ghost"]:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}

.badge[data-variant="link"] {
  background: transparent;
  color: var(--primary);
  text-underline-offset: 4px;
}
a.badge[data-variant="link"]:hover {
  text-decoration: underline;
}

/* -------------------- Status (versão suave) -------------------- */

.badge[data-variant="success"] {
  background: var(--success-soft);
  color: var(--success-soft-foreground);
}

.badge[data-variant="warning"] {
  background: var(--warning-soft);
  color: var(--warning-soft-foreground);
}

.badge[data-variant="info"] {
  background: var(--info-soft);
  color: var(--info-soft-foreground);
}
`;export{n as default};
