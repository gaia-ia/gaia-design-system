const e=`/* Mídia filha preenche a caixa. Especificidade zero: fácil de sobrescrever. */
:where(.aspectRatio > img, .aspectRatio > video) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
`;export{e as default};
