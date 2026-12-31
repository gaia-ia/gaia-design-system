const n=`.chartContainer {
  /* Gráfico não tem largura natural: sem isto ele some num pai flex que
     encolhe até o conteúdo. */
  width: 100%;
  min-width: 0;
  display: flex;
  aspect-ratio: 16 / 9;
  justify-content: center;
  font-size: var(--text-xs);
  position: relative;
}

/* Recharts: troca as cores padrão (#fff, #ccc) pelos tokens. Os seletores
   abaixo casam com os atributos que o Recharts escreve; não são cores. */
.chartContainer :global(.recharts-layer),
.chartContainer :global(.recharts-surface),
.chartContainer :global(.recharts-sector) {
  outline: none;
}

/* Com o accessibilityLayer do Recharts o SVG recebe foco pelo teclado. */
.chartContainer :global(.recharts-surface):focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* Descrição do gráfico, só para leitores de tela. */
.srOnly {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.chartContainer :global(.recharts-sector[stroke="#fff"]) {
  stroke: transparent;
}

.chartContainer :global(.recharts-dot[stroke="#fff"]) {
  stroke: transparent;
}

.chartContainer :global(.recharts-cartesian-axis-tick text) {
  fill: var(--muted-foreground);
}

.chartContainer :global(.recharts-cartesian-grid line[stroke="#ccc"]),
.chartContainer :global(.recharts-reference-line [stroke="#ccc"]),
.chartContainer :global(.recharts-polar-grid [stroke="#ccc"]) {
  stroke: var(--border);
}

.chartContainer :global(.recharts-curve.recharts-tooltip-cursor) {
  stroke: var(--border);
}

.chartContainer :global(.recharts-rectangle.recharts-tooltip-cursor) {
  fill: var(--muted);
}

.chartContainer :global(.recharts-radial-bar-background-sector) {
  fill: var(--muted);
}

/* Tooltip */
.tooltip {
  display: grid;
  min-width: 100px;
  align-items: start;
  gap: var(--space-1-5);
  border-radius: var(--radius-lg);
  padding: var(--space-1-5) 0.625rem;
  font-size: var(--text-xs);
  background: var(--popover);
  color: var(--popover-foreground);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-xl);
}

.tooltipGrid {
  display: grid;
  gap: var(--space-1-5);
}

.tooltipLabel {
  font-weight: var(--font-weight-medium);
}

.tooltipRow {
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  align-items: stretch;
  gap: var(--space-2);
}

.tooltipRowDotAlign {
  align-items: center;
}

.tooltipRowIcon {
  flex-shrink: 0;
  border-radius: var(--radius-xs);
  border: 1px solid var(--_indicator-border, currentColor);
  background: var(--_indicator-bg, currentColor);
}

/* indicator sizes / variants */
.dot {
  width: 10px;
  height: 10px;
}

.line {
  width: 4px;
  height: 100%;
}

.dashed {
  width: 0;
  height: 0;
  border: 1.5px dashed var(--_indicator-border, currentColor);
  background: transparent;
}

.dashedNestFix {
  margin-block: var(--space-0-5);
}

.tooltipRowBody {
  display: flex;
  flex: 1;
  justify-content: space-between;
  line-height: 1;
  gap: var(--space-1-5);
}

.tooltipRowBodyNestEnd {
  align-items: end;
}

.tooltipRowBodyCenter {
  align-items: center;
}

.tooltipRowTextGroup {
  display: grid;
  gap: var(--space-1-5);
}

.tooltipMuted {
  color: var(--muted-foreground);
}

.tooltipValue {
  color: var(--foreground-strong);
  font-family: var(--font-mono);
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
}

/* Legend */
.legend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
}

.legendPadTop {
  padding-top: var(--space-3);
}

.legendPadBottom {
  padding-bottom: var(--space-3);
}

.legendItem {
  display: flex;
  align-items: center;
  gap: var(--space-1-5);
  color: var(--muted-foreground);
}

.legendSwatch {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-xs);
  flex-shrink: 0;
}
`;export{n as default};
