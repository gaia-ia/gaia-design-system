const n=`.container {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.container:has(:disabled) {
  opacity: 0.5;
}

.input:disabled {
  cursor: not-allowed;
}

.group {
  display: flex;
  align-items: center;
}

/* Mesmo visual do Input: borda --input, fundo transparente, foco --ring. */
.slot {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--control);
  height: var(--control);
  border: 1px solid var(--input);
  border-inline-start-width: 0;
  background-color: transparent;
  box-shadow: var(--shadow-xs);
  color: var(--foreground);
  font-size: var(--text-sm);
  outline: none;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    outline-color var(--duration-normal) var(--ease-out);
}

.slot:first-child {
  border-inline-start-width: 1px;
  border-start-start-radius: var(--radius-md);
  border-end-start-radius: var(--radius-md);
}

.slot:last-child {
  border-start-end-radius: var(--radius-md);
  border-end-end-radius: var(--radius-md);
}

.slot[data-active="true"] {
  z-index: 10;
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* Erro: \`aria-invalid\` no InputOTP (vai para o input) ou no próprio slot. */
.slot[aria-invalid="true"],
.container:has(input[aria-invalid="true"]) .slot {
  border-color: var(--destructive);
}

.slot[data-active="true"][aria-invalid="true"],
.container:has(input[aria-invalid="true"]) .slot[data-active="true"] {
  outline-color: var(--destructive);
}

/* -------------------- Cursor falso -------------------- */

.caretWrapper {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.caret {
  width: 1px;
  height: 16px;
  background-color: var(--foreground);
  animation: caretBlink calc(var(--duration-loop) * 1.25) var(--ease-in-out)
    infinite;
}

@keyframes caretBlink {
  0%,
  70%,
  100% {
    opacity: 1;
  }

  20%,
  50% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .caret {
    animation: none;
  }
}

/* -------------------- Separador -------------------- */

.separator {
  display: flex;
  align-items: center;
  color: var(--foreground-subtle);
}

.separator svg {
  width: 16px;
  height: 16px;
}
`;export{n as default};
