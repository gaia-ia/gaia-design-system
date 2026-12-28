const n=`.skeleton {
  border-radius: var(--radius-md);
  background-color: var(--accent);
  /* Pulso lento: 8× a duração "slow" do tema. */
  animation: pulse calc(var(--duration-slow) * 8) var(--ease-in-out) infinite;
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
