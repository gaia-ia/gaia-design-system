const n=`.collapsibleContent {
  overflow: hidden;
}

.collapsibleContent[data-state="open"] {
  animation: collapsibleDown var(--duration-normal) var(--ease-out);
}

.collapsibleContent[data-state="closed"] {
  animation: collapsibleUp var(--duration-normal) var(--ease-out);
}

/* Altura medida pelo Radix. */
@keyframes collapsibleDown {
  from {
    height: 0;
  }
  to {
    height: var(--radix-collapsible-content-height);
  }
}

@keyframes collapsibleUp {
  from {
    height: var(--radix-collapsible-content-height);
  }
  to {
    height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .collapsibleContent {
    animation: none !important;
  }
}
`;export{n as default};
