const n=`/* Trilho suave do primário; o indicador usa o primário cheio. */
.progress {
  position: relative;
  width: 100%;
  height: 0.5rem;
  overflow: hidden;
  border-radius: var(--radius-full);
  background-color: var(--primary-soft);
}

.indicator {
  width: 100%;
  height: 100%;
  flex: 1;
  background-color: var(--progress-color, var(--primary));
  transition: transform var(--duration-slow) var(--ease-out);
}

/* Sem valor: a espera não tem previsão, então a barra vai e volta. */
.progress[data-state="indeterminate"] .indicator {
  width: 40%;
  animation: progressLoop calc(var(--duration-loop) * 1.5) var(--ease-in-out)
    infinite alternate;
}

@keyframes progressLoop {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(150%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .indicator {
    transition: none;
  }

  /* Parada e cheia em meio tom: comunica espera sem movimento. */
  .progress[data-state="indeterminate"] .indicator {
    width: 100%;
    opacity: 0.5;
    animation: none;
  }
}
`;export{n as default};
