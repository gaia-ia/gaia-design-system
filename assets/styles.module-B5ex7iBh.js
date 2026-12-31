const n=`.alertDialogOverlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-overlay);
  background: var(--overlay);
}

.alertDialogOverlay[data-state="open"] {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}

.alertDialogOverlay[data-state="closed"] {
  animation: fadeOut var(--duration-fast) var(--ease-out);
}

.alertDialogContent {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: var(--z-overlay);
  display: grid;
  gap: var(--space-4);
  width: 100%;
  max-width: calc(100% - 2rem);
  /* Conteúdo alto rola em vez de sair da tela. */
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  padding: var(--space-6);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-lg);
  transform: translate(-50%, -50%);
}

.alertDialogContent[data-size="sm"] {
  max-width: 20rem;
}

@media (min-width: 640px) {
  .alertDialogContent[data-size="default"] {
    max-width: 32rem;
  }
}

.alertDialogContent[data-state="open"] {
  animation: zoomIn var(--duration-normal) var(--ease-out);
}

.alertDialogContent[data-state="closed"] {
  animation: zoomOut var(--duration-fast) var(--ease-out);
}

.alertDialogContent:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* -------------------- Header -------------------- */

.alertDialogHeader {
  display: grid;
  grid-template-rows: auto 1fr;
  place-items: center;
  gap: var(--space-1-5);
  text-align: center;
}

.alertDialogHeader:has([data-slot="alert-dialog-media"]) {
  grid-template-rows: auto auto 1fr;
  column-gap: var(--space-6);
}

/* No tamanho padrão, a partir de 640px, alinha à esquerda e põe a mídia
   numa coluna ao lado do título e da descrição. */
@media (min-width: 640px) {
  .alertDialogContent[data-size="default"] .alertDialogHeader {
    place-items: start;
    text-align: left;
  }

  .alertDialogContent[data-size="default"]
    .alertDialogHeader:has([data-slot="alert-dialog-media"]) {
    grid-template-rows: auto 1fr;
  }

  .alertDialogContent[data-size="default"]
    .alertDialogHeader:has([data-slot="alert-dialog-media"])
    .alertDialogTitle {
    grid-column-start: 2;
  }

  .alertDialogContent[data-size="default"] .alertDialogMedia {
    grid-row: span 2;
  }
}

.alertDialogTitle {
  color: var(--foreground-strong);
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: var(--font-weight-semibold);
  line-height: var(--leading-tight);
}

.alertDialogDescription {
  color: var(--foreground-soft);
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
}

.alertDialogMedia {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 4rem;
  height: 4rem;
  margin-bottom: var(--space-2);
  border-radius: var(--radius-md);
  background: var(--muted);
}

.alertDialogMedia > svg {
  width: 2rem;
  height: 2rem;
}

/* -------------------- Footer -------------------- */

.alertDialogFooter {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--space-2);
}

@media (min-width: 640px) {
  .alertDialogFooter {
    flex-direction: row;
    justify-content: flex-end;
  }
}

/* No tamanho sm os dois botões dividem a largura. */
.alertDialogContent[data-size="sm"] .alertDialogFooter {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* -------------------- Animações -------------------- */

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

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.95);
  }
}

@keyframes zoomOut {
  to {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .alertDialogOverlay,
  .alertDialogContent {
    animation: none !important;
  }
}
`;export{n as default};
