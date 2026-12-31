/**
 * Prepara um texto para busca: minúsculas e sem acentos.
 *
 * @param {string} text - O texto original.
 * @returns {string} O texto comparável.
 *
 * @example
 * normalizeText("Ação"); // "acao"
 */
export const normalizeText = (text: string): string =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
