const n=`.panelGroup {
  display: flex;
  height: 100%;
  width: 100%;
}

.panelGroup[data-panel-group-direction="vertical"] {
  flex-direction: column;
}

.handle {
  position: relative;
  display: flex;
  width: 1px;
  align-items: center;
  justify-content: center;
  background-color: var(--border);
}

.handle:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

.handle::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 4px;
  transform: translateX(-50%);
}

/* In a vertical group the handle is a horizontal divider */
.panelGroup[data-panel-group-direction="vertical"] > .handle {
  height: 1px;
  width: 100%;
}

.panelGroup[data-panel-group-direction="vertical"] > .handle::after {
  top: 50%;
  bottom: auto;
  left: 0;
  height: 4px;
  width: 100%;
  transform: translateY(-50%);
}

.panelGroup[data-panel-group-direction="vertical"] > .handle > .handleGrip {
  transform: rotate(90deg);
}

.handleGrip {
  z-index: 10;
  display: flex;
  height: 1.5rem;
  width: 4px;
  flex-shrink: 0;
  border-radius: var(--radius-lg);
  background-color: var(--border);
}
`;export{n as default};
