const n=`.skeleton {
  border-radius: var(--radius-md);
  background-color: var(--accent);
  /* Pulso lento: 2× a volta do Spinner do tema. */
  animation: pulse calc(var(--duration-loop) * 2) var(--ease-in-out) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .skeleton {
    animation: none;
  }
}

@keyframes pulse {
  50% {
    opacity: 0.5;
  }
}
`;export{n as default};
