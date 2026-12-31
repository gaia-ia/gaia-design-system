const n=`.overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-overlay);
  background: var(--overlay);
}

.overlay[data-state="open"] {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}

.overlay[data-state="closed"] {
  animation: fadeOut var(--duration-normal) var(--ease-out);
}

.overlay[data-open] {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}

.overlay[data-closed] {
  animation: fadeOut var(--duration-normal) var(--ease-out);
}

.content {
  position: fixed;
  z-index: var(--z-overlay);

  display: flex;
  flex-direction: column;
  height: auto;

  background: var(--background);
  color: var(--foreground);
  font-size: var(--text-sm);
}

.content[data-vaul-drawer-direction="bottom"] {
  left: 0;
  right: 0;
  bottom: 0;

  margin-top: 6rem;
  max-height: 80vh;

  border-top: 1px solid var(--border);
  border-top-left-radius: var(--radius-xl);
  border-top-right-radius: var(--radius-xl);
}

.content[data-vaul-drawer-direction="top"] {
  left: 0;
  right: 0;
  top: 0;

  margin-bottom: 6rem;
  max-height: 80vh;

  border-bottom: 1px solid var(--border);
  border-bottom-left-radius: var(--radius-xl);
  border-bottom-right-radius: var(--radius-xl);
}

.content[data-vaul-drawer-direction="left"] {
  top: 0;
  bottom: 0;
  left: 0;

  width: 75%;
  border-right: 1px solid var(--border);
  border-top-right-radius: var(--radius-xl);
  border-bottom-right-radius: var(--radius-xl);
}

.content[data-vaul-drawer-direction="right"] {
  top: 0;
  bottom: 0;
  right: 0;

  width: 75%;
  border-left: 1px solid var(--border);
  border-top-left-radius: var(--radius-xl);
  border-bottom-left-radius: var(--radius-xl);
}

@media (min-width: 640px) {
  .content[data-vaul-drawer-direction="left"],
  .content[data-vaul-drawer-direction="right"] {
    max-width: 24rem;
  }
}

.handle {
  width: 100px;
  height: 0.25rem;
  border-radius: var(--radius-full);
  margin: var(--space-4) auto 0;
  flex-shrink: 0;

  background: var(--muted);

  display: none;
}

.content[data-vaul-drawer-direction="bottom"] .handle {
  display: block;
}

.header {
  display: flex;
  flex-direction: column;
  padding: var(--space-4);
  gap: var(--space-0-5);
}

.content[data-vaul-drawer-direction="bottom"] .header,
.content[data-vaul-drawer-direction="top"] .header {
  text-align: center;
}

@media (min-width: 768px) {
  .header {
    gap: var(--space-1-5);
    text-align: left;
  }
}

.footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-4);
  margin-top: auto;
}

.title {
  color: var(--foreground-strong);
  font-family: var(--font-heading);
  font-size: var(--text-base);
  font-weight: var(--font-weight-semibold);
}

.description {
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

@media (prefers-reduced-motion: reduce) {
  .overlay,
  .content {
    animation: none !important;
    transition: none !important;
  }
}
`;export{n as default};
