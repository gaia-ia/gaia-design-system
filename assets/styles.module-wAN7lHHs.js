const n=`.spinner {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  animation: spin var(--duration-loop) linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Movimento reduzido: gira bem devagar em vez de parar, para ainda indicar
   que algo está acontecendo. */
@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation-duration: calc(var(--duration-loop) * 3);
  }
}
`;export{n as default};
