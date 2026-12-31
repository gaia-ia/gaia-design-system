const n=`.root {
  width: 100%;
}

/* Item */

.item {
  border-bottom: 1px solid var(--border);
}

.item:last-child {
  border-bottom: 0;
}

/* Trigger */

.header {
  display: flex;
}

.trigger {
  display: flex;
  flex: 1;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-4) 0;
  border: none;
  border-radius: var(--radius-md);
  background: none;
  color: var(--foreground-strong);
  font: inherit;
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  text-align: left;
  cursor: pointer;
  outline: none;
  transition:
    color var(--duration-normal) var(--ease-out),
    box-shadow var(--duration-normal) var(--ease-out);
}

.trigger:hover {
  text-decoration: underline;
}

.trigger:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger:disabled {
  pointer-events: none;
  opacity: 0.5;
}

/* Chevron */

.chevron {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
  pointer-events: none;
  transform: translateY(2px);
  transition: transform var(--duration-normal) var(--ease-out);
  color: var(--foreground-subtle);
}

.trigger[data-state="open"] .chevron {
  transform: rotate(180deg) translateY(-2px);
}

/* Content */

.content {
  overflow: hidden;
  font-size: var(--text-sm);
}

.content[data-state="open"] {
  animation: accordionDown var(--duration-normal) var(--ease-out);
}

.content[data-state="closed"] {
  animation: accordionUp var(--duration-normal) var(--ease-out);
}

.contentInner {
  padding-bottom: var(--space-4);
  color: var(--foreground);
  font-size: var(--text-sm);
}

@keyframes accordionDown {
  from {
    height: 0;
  }
  to {
    height: var(--radix-accordion-content-height);
  }
}

@keyframes accordionUp {
  from {
    height: var(--radix-accordion-content-height);
  }
  to {
    height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .content[data-state="open"],
  .content[data-state="closed"] {
    animation: none;
  }
}
`;export{n as default};
