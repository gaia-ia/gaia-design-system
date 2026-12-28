const n=`.background {
  position: fixed;
  inset: 0;
  z-index: 50;
  background-color: var(--overlay);
  animation: overlayIn var(--duration-normal) var(--ease-out);
}

.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 50;
  transform: translate(-50%, -50%);
  width: calc(100% - 32px);
  max-width: 600px;
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background-color: var(--popover);
  color: var(--popover-foreground);
  box-shadow: var(--shadow-lg);
  font-family: var(--font-sans);
  animation: modalIn var(--duration-normal) var(--ease-out);
}

.modal,
.content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.header {
  display: flex;
  align-items: flex-start;
  gap: 1rem;

  & > :first-child {
    flex: 1;
    min-width: 0;
  }
}

.buttons {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
  width: 100%;

  & > * {
    width: fit-content;
  }
}

@keyframes overlayIn {
  from {
    opacity: 0;
  }
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.95);
  }
}

@media (prefers-reduced-motion: reduce) {
  .background,
  .modal {
    animation: none;
  }
}
`;export{n as default};
