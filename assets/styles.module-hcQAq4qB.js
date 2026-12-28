const n=`.dialogOverlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background-color: var(--overlay);
}

.dialogOverlay[data-state="open"] {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}

.dialogOverlay[data-state="closed"] {
  animation: fadeOut var(--duration-fast) var(--ease-in-out);
}

.dialogContent {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 50;
  display: grid;
  gap: 1rem;
  width: 100%;
  max-width: calc(100% - 2rem);
  /* Conteúdo alto (formulários, zoom) rola em vez de sair da tela. */
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-lg);
  transform: translate(-50%, -50%);
}

@media (min-width: 640px) {
  .dialogContent {
    max-width: 32rem;
  }
}

.dialogContent[data-state="open"] {
  animation:
    fadeIn var(--duration-normal) var(--ease-out),
    zoomIn var(--duration-normal) var(--ease-out);
}

.dialogContent[data-state="closed"] {
  animation:
    fadeOut var(--duration-fast) var(--ease-in-out),
    zoomOut var(--duration-fast) var(--ease-in-out);
}

.dialogClose {
  position: absolute;
  top: 1rem;
  right: 1rem;
  color: var(--muted-foreground);
}

.dialogClose:hover {
  color: var(--foreground);
}

.dialogHeader {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  text-align: center;
}

@media (min-width: 640px) {
  .dialogHeader {
    text-align: left;
  }
}

.dialogFooter {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.5rem;
}

@media (min-width: 640px) {
  .dialogFooter {
    flex-direction: row;
    justify-content: flex-end;
  }
}

.dialogTitle {
  color: var(--foreground-strong);
  font-family: var(--font-heading);
  font-size: var(--text-lg);
  font-weight: var(--font-weight-semibold);
  line-height: 1;
}

.dialogDescription {
  color: var(--foreground-soft);
  font-size: var(--text-sm);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

@keyframes zoomIn {
  from {
    transform: translate(-50%, -50%) scale(0.95);
  }
  to {
    transform: translate(-50%, -50%) scale(1);
  }
}

@keyframes zoomOut {
  from {
    transform: translate(-50%, -50%) scale(1);
  }
  to {
    transform: translate(-50%, -50%) scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .dialogOverlay,
  .dialogContent {
    animation: none !important;
  }
}
`;export{n as default};
