const n=`/* Superfície invertida, como no shadcn. */
.content {
  z-index: var(--z-overlay);
  width: fit-content;
  max-width: 20rem;
  padding: var(--space-1-5) var(--space-3);
  border-radius: var(--radius-md);
  background-color: var(--foreground-strong);
  color: var(--background);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  line-height: var(--leading-normal);
  text-wrap: balance;
  transform-origin: var(--radix-tooltip-content-transform-origin);
  animation: tooltipIn var(--duration-fast) var(--ease-out);
}

.content[data-state="closed"] {
  animation: tooltipOut var(--duration-fast) var(--ease-out);
}

.arrow {
  fill: var(--foreground-strong);
}

@keyframes tooltipIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes tooltipOut {
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .content,
  .content[data-state="closed"] {
    animation: none;
  }
}
`;export{n as default};
