const n=`.spinner {
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  /* Uma volta ≈ 1s, derivada do token de duração. */
  animation: spin calc(var(--duration-slow) * 4) linear infinite;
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
    animation-duration: calc(var(--duration-slow) * 12);
  }
}
`;export{n as default};
