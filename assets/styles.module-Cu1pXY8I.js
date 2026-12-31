const n=`/* Switch no padrão shadcn: trilho --primary ligado, --input desligado. */
.root {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  width: 32px;
  height: 18px;
  padding: 0;
  border: 1px solid transparent;
  border-radius: var(--radius-full);
  background-color: var(--input);
  box-shadow: var(--shadow-xs);
  cursor: pointer;
  outline: none;
  transition:
    background-color var(--duration-normal) var(--ease-out),
    border-color var(--duration-normal) var(--ease-out);
}

.root[data-size="sm"] {
  width: 24px;
  height: 14px;
}

.root[data-state="checked"] {
  background-color: var(--primary);
}

.root[data-state="unchecked"] {
  background-color: var(--input);
}

.root:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.root[aria-invalid="true"] {
  border-color: var(--destructive);
}

.root[data-disabled] {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Área de toque maior que o desenho. */
.root::after {
  content: "";
  position: absolute;
  inset: -8px -12px;
}

.thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: var(--radius-full);
  background-color: var(--background);
  pointer-events: none;
  transform: translateX(0);
  transition: transform var(--duration-normal) var(--ease-out);
}

.root[data-size="sm"] .thumb {
  width: 12px;
  height: 12px;
}

.root[data-state="checked"] .thumb {
  transform: translateX(calc(100% - 2px));
}

.field {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.field_label {
  color: var(--foreground);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
}

.field:has(.root[data-disabled]) .field_label {
  cursor: not-allowed;
  opacity: 0.5;
}
`;export{n as default};
