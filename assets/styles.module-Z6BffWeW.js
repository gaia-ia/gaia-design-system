const n=`/* Contêiner e rótulo, na mesma estrutura de Select/DatePicker */
.container {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
}

.body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.label {
  color: var(--foreground);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  line-height: var(--leading-tight);
}

.required {
  margin-left: 4px;
  color: var(--destructive);
}

.hint {
  color: var(--muted-foreground);
  font-size: var(--text-xs);
}

.error {
  color: var(--destructive);
  font-size: var(--text-xs);
}

/* Gatilho: amostra + valor atual, com cara de botão outline */
.trigger {
  display: inline-flex;
  width: fit-content;
  align-items: center;
  gap: 8px;
  padding: 6px 10px 6px 6px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  box-shadow: var(--shadow-xs);
  cursor: pointer;
  transition:
    border-color var(--duration-normal) var(--ease-out),
    background-color var(--duration-normal) var(--ease-out);
}

.trigger:hover:not(:disabled) {
  border-color: var(--input-hover);
  background-color: var(--accent);
}

.trigger:focus-visible {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.trigger:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.trigger[data-error="true"],
.trigger[aria-invalid="true"] {
  border-color: var(--destructive);
}

.triggerValue {
  color: var(--foreground);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

/* Amostra — no gatilho e como componente avulso */
.swatch {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  /* Xadrez para mostrar transparência */
  background-image:
    linear-gradient(45deg, var(--muted) 25%, transparent 25%),
    linear-gradient(-45deg, var(--muted) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, var(--muted) 75%),
    linear-gradient(-45deg, transparent 75%, var(--muted) 75%);
  background-size: 8px 8px;
  background-position:
    0 0,
    0 4px,
    4px -4px,
    -4px 0;
}

.swatch[data-alpha-preview="false"] {
  background-image: none;
}

.swatch::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: var(--swatch-color, transparent);
}

.swatchSm {
  width: 16px;
  height: 16px;
  border-radius: var(--radius-sm);
}

.swatchMd {
  width: 22px;
  height: 22px;
}

.swatchLg {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-lg);
}

/* Popover e superfície inline */
.popoverContent {
  z-index: 50;
  width: 260px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-md);
}

.inlineContent {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 260px;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--card);
  color: var(--card-foreground);
}

.surface {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Ajustes do react-colorful. Os gradientes de cor (saturação, matiz) e o
   ponteiro branco vêm do CSS que a própria lib injeta: são o espaço de cor,
   não dependem do tema. */
.surface :global(.react-colorful) {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  height: auto;
  user-select: none;
  cursor: default;
}

.surface :global(.react-colorful__saturation) {
  position: relative;
  flex-grow: 1;
  height: 160px;
  border-bottom: none;
  border-radius: var(--radius-lg);
}

.surface :global(.react-colorful__hue),
.surface :global(.react-colorful__alpha) {
  position: relative;
  height: 12px;
  border-radius: var(--radius-full);
}

.surface :global(.react-colorful__last-control) {
  border-radius: var(--radius-full);
}

.surface :global(.react-colorful__alpha) {
  background-image:
    linear-gradient(45deg, var(--muted) 25%, transparent 25%),
    linear-gradient(-45deg, var(--muted) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, var(--muted) 75%),
    linear-gradient(-45deg, transparent 75%, var(--muted) 75%);
  background-size: 8px 8px;
  background-position:
    0 0,
    0 4px,
    4px -4px,
    -4px 0;
}

.surface :global(.react-colorful__alpha-gradient) {
  position: absolute;
  inset: 0;
  border-radius: var(--radius-full);
  pointer-events: none;
}

.surface :global(.react-colorful__pointer) {
  z-index: 1;
  width: 16px;
  height: 16px;
  box-shadow: var(--shadow-md);
  cursor: grab;
}

.surface :global(.react-colorful__pointer:active) {
  cursor: grabbing;
}

.surface :global(.react-colorful__interactive) {
  outline: none;
  touch-action: none;
}

.surface :global(.react-colorful__interactive:focus .react-colorful__pointer) {
  transform: translate(-50%, -50%) scale(1.1);
}

/* Anel de foco visível nos controles (2D, matiz, alfa): o ponteiro é
   branco, então só a escala não basta. */
.surface
  :global(.react-colorful__interactive:focus-visible .react-colorful__pointer) {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* Barra: conta-gotas + formato + valor */
.toolbar {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
}

.eyeDropper {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  cursor: pointer;
  transition: background-color var(--duration-normal) var(--ease-out);
}

.eyeDropper:hover:not(:disabled) {
  background-color: var(--accent);
  color: var(--accent-foreground);
}

.eyeDropper:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.formatSelect {
  flex-shrink: 0;
  height: 28px;
  padding: 0 22px 0 8px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--font-weight-medium);
  text-transform: uppercase;
  cursor: pointer;
  appearance: none;
  /* Seta desenhada com a cor do texto */
  background-image:
    linear-gradient(45deg, transparent 50%, currentColor 50%),
    linear-gradient(135deg, currentColor 50%, transparent 50%);
  background-position:
    calc(100% - 10px) 50%,
    calc(100% - 6px) 50%;
  background-size:
    4px 4px,
    4px 4px;
  background-repeat: no-repeat;
}

.formatSelect option {
  background-color: var(--popover);
  color: var(--popover-foreground);
}

.input {
  flex-grow: 1;
  min-width: 0;
  height: 28px;
  padding: 0 8px;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  background-color: transparent;
  color: var(--foreground);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
}

.input:focus-visible,
.formatSelect:focus-visible,
.eyeDropper:focus-visible {
  border-color: var(--ring);
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.input[aria-invalid="true"] {
  border-color: var(--destructive);
}

.input[aria-invalid="true"]:focus-visible {
  outline-color: var(--destructive);
}
`;export{n as default};
