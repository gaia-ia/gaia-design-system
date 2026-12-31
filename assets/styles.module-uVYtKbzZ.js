const n=`/* Fundo escurecido atrás do painel. */
.overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-overlay);
  background: var(--overlay);
}

.overlay[data-state="open"] {
  animation: fadeIn var(--duration-slow) var(--ease-out);
}

.overlay[data-state="closed"] {
  animation: fadeOut var(--duration-normal) var(--ease-out);
}

/* Painel que entra pela borda da tela. */
.content {
  position: fixed;
  z-index: var(--z-overlay);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  background-color: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  box-shadow: var(--shadow-lg);
  outline: none;
}

.content[data-side="right"] {
  inset-block: 0;
  right: 0;
  width: 75%;
  height: 100%;
  border-left: 1px solid var(--border);
}

.content[data-side="left"] {
  inset-block: 0;
  left: 0;
  width: 75%;
  height: 100%;
  border-right: 1px solid var(--border);
}

.content[data-side="top"] {
  inset-inline: 0;
  top: 0;
  height: auto;
  border-bottom: 1px solid var(--border);
}

.content[data-side="bottom"] {
  inset-inline: 0;
  bottom: 0;
  height: auto;
  border-top: 1px solid var(--border);
}

@media (min-width: 640px) {
  .content[data-side="left"],
  .content[data-side="right"] {
    max-width: 24rem;
  }
}

/* Entrada e saída deslizando pela borda de origem. */
.content[data-state="open"] {
  animation: slideIn var(--duration-slow) var(--ease-out);
}

.content[data-state="closed"] {
  animation: slideOut var(--duration-normal) var(--ease-out);
}

.content[data-side="right"] {
  --sheet-from: translateX(100%);
}

.content[data-side="left"] {
  --sheet-from: translateX(-100%);
}

.content[data-side="top"] {
  --sheet-from: translateY(-100%);
}

.content[data-side="bottom"] {
  --sheet-from: translateY(100%);
}

.closeButton {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
}

.header {
  display: flex;
  flex-direction: column;
  gap: var(--space-1-5);
  padding: var(--space-4);
}

.content:has(> .closeButton) > .header {
  padding-right: calc(var(--control-sm) + var(--space-4));
}

.footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: auto;
  padding: var(--space-4);
}

.title {
  font-family: var(--font-heading);
  font-size: var(--text-base);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-normal);
  color: var(--foreground-strong);
}

.description {
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
  color: var(--foreground-soft);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
}

@keyframes fadeOut {
  to {
    opacity: 0;
  }
}

@keyframes slideIn {
  from {
    transform: var(--sheet-from);
  }
}

@keyframes slideOut {
  to {
    transform: var(--sheet-from);
  }
}

@media (prefers-reduced-motion: reduce) {
  .overlay[data-state],
  .content[data-state] {
    animation: none;
  }
}
`;export{n as default};
