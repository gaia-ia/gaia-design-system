const n=`.popoverContent {
  z-index: var(--z-overlay);
  width: 18rem;
  padding: var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  outline: none;
  transform-origin: var(--radix-popover-content-transform-origin);
}

.popoverContent[data-state="open"] {
  animation: popoverIn var(--duration-fast) var(--ease-out);
}

.popoverContent[data-state="closed"] {
  animation: popoverOut var(--duration-fast) var(--ease-out);
}

@keyframes popoverIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
}

@keyframes popoverOut {
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .popoverContent[data-state] {
    animation: none;
  }
}
`;export{n as default};
