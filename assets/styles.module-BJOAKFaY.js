const n=`/* SliderPrimitive.Root — contêiner */
.root {
  position: relative;
  display: flex;
  width: 100%;
  align-items: center;
  touch-action: none;
  user-select: none;
}

.root[data-disabled] {
  opacity: 0.5;
}

.root[data-orientation="vertical"] {
  width: auto;
  height: 100%;
  min-height: 10rem;
  flex-direction: column;
}

/* SliderPrimitive.Track — trilho */
.track {
  position: relative;
  flex-grow: 1;
  overflow: hidden;
  border-radius: var(--radius-full);
  background-color: var(--muted);
}

.track[data-orientation="horizontal"] {
  width: 100%;
  height: 6px;
}

.track[data-orientation="vertical"] {
  width: 6px;
  height: 100%;
}

/* SliderPrimitive.Range — parte preenchida */
.range {
  position: absolute;
  background-color: var(--primary);
  user-select: none;
}

.range[data-orientation="horizontal"] {
  height: 100%;
}

.range[data-orientation="vertical"] {
  width: 100%;
}

/* SliderPrimitive.Thumb — alça (shadcn: fundo claro com borda --primary) */
.thumb {
  position: relative;
  display: block;
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  border: 1px solid var(--primary);
  border-radius: var(--radius-full);
  background-color: var(--background);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  user-select: none;
  transition: box-shadow var(--duration-normal) var(--ease-out);
}

/* Área de toque maior */
.thumb::after {
  content: "";
  position: absolute;
  inset: -8px;
}

.thumb:hover,
.thumb:active {
  box-shadow:
    var(--shadow-sm),
    0 0 0 4px color-mix(in srgb, var(--ring) 35%, transparent);
  outline: none;
}

.thumb:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.thumb[data-disabled] {
  pointer-events: none;
  opacity: 0.5;
}
`;export{n as default};
