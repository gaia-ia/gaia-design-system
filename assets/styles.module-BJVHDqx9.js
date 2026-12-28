const r=`/* Trilho suave do primário; o indicador usa o primário cheio. */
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

@media (prefers-reduced-motion: reduce) {
  .indicator {
    transition: none;
  }
}
`;export{r as default};
