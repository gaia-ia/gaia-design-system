const n=`/* O visual é o do Dialog; aqui só o que muda: mais largo e com respiro maior. */
@media (min-width: 640px) {
  .modal[data-slot="dialog-content"] {
    max-width: 600px;
  }
}

.modal[data-slot="dialog-content"],
.content {
  gap: var(--space-6);
}

.content {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.buttons {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-2);
  width: 100%;

  & > * {
    width: fit-content;
  }
}
`;export{n as default};
