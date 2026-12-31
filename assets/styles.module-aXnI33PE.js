const n=`.hoverCardContent {
  z-index: var(--z-overlay);
  width: 16rem;
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
  font-size: var(--text-sm);
  outline: none;
  transform-origin: var(--radix-hover-card-content-transform-origin);
}

.hoverCardContent[data-state="open"] {
  animation: zoomIn var(--duration-normal) var(--ease-out);
}

.hoverCardContent[data-state="closed"] {
  animation: zoomOut var(--duration-fast) var(--ease-out);
}

/* Entra deslizando a partir do lado do gatilho. */
.hoverCardContent[data-state="open"][data-side="top"] {
  --slide-y: 8px;
}

.hoverCardContent[data-state="open"][data-side="bottom"] {
  --slide-y: -8px;
}

.hoverCardContent[data-state="open"][data-side="left"] {
  --slide-x: 8px;
}

.hoverCardContent[data-state="open"][data-side="right"] {
  --slide-x: -8px;
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: translate(var(--slide-x, 0), var(--slide-y, 0)) scale(0.95);
  }
}

@keyframes zoomOut {
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hoverCardContent {
    animation: none !important;
  }
}
`;export{n as default};
