export type TableProps = React.ComponentProps<"table"> & {
  /**
   * Accessible name of the scroll container (`role="region"`). The container
   * is keyboard-focusable so wide tables can be scrolled with the arrow keys.
   * Defaults to `"Tabela"`; pass something specific when a page has more than
   * one table.
   */
  containerLabel?: string;
  /** Altura das linhas. `compact` cabe mais linhas por tela. Padrão: "default". */
  density?: "default" | "compact";
};
export type THeadProps = React.ComponentProps<"thead">;
export type TBodyProps = React.ComponentProps<"tbody">;
export type TFootProps = React.ComponentProps<"tfoot">;
export type TRProps = React.ComponentProps<"tr">;
export type THProps = React.ComponentProps<"th"> & {
  /** Coluna de número: alinha à direita, com algarismos da mesma largura. */
  numeric?: boolean;
  /** Ordem atual desta coluna. Sem valor: ainda não ordenada. */
  sort?: "ascending" | "descending";
  /** Torna o cabeçalho um botão de ordenar. Quem ordena os dados é o app. */
  onSort?: () => void;
};
export type TDProps = React.ComponentProps<"td"> & {
  /** Célula de número: alinha à direita, com algarismos da mesma largura. */
  numeric?: boolean;
};
export type CaptionProps = React.ComponentProps<"caption">;
