import { Tooltip as TooltipPrimitive } from "radix-ui";
import * as React from "react";

import clsx from "../../utils/clsx";
import { usePortalContainer } from "../../utils/portalContainer";
import styles from "./styles.module.css";
import type {
  TooltipContentProps,
  TooltipProps,
  TooltipProviderProps,
  TooltipTriggerProps,
} from "./types";

// Um Tooltip solto cria o próprio provider; dentro de um `TooltipProvider`, usa
// o de fora, para o `delayDuration` dele valer.
const InsideProviderContext = React.createContext(false);

/**
 * Provider das dicas: define o atraso de abertura compartilhado.
 * Opcional: cada `Tooltip` já traz o seu; use para agrupar várias dicas.
 *
 * @component
 * @param {TooltipProviderProps} props - Props do Radix `Tooltip.Provider`.
 * @param {number} [props.delayDuration=0] - Atraso (ms) para abrir.
 * @returns {React.ReactElement} O provider.
 *
 * @example
 * <TooltipProvider delayDuration={200}>...</TooltipProvider>
 */
function TooltipProvider({
  delayDuration = 0,
  ...props
}: TooltipProviderProps) {
  return (
    <InsideProviderContext.Provider value>
      <TooltipPrimitive.Provider
        data-slot="tooltip-provider"
        delayDuration={delayDuration}
        {...props}
      />
    </InsideProviderContext.Provider>
  );
}

/**
 * Dica que aparece no hover ou no foco do gatilho (padrão shadcn, Radix
 * Tooltip). Fecha com Esc e fica aberta enquanto o ponteiro está sobre ela
 * (WCAG 1.4.13). Não ponha informação essencial só na dica.
 *
 * @component
 * @param {TooltipProps} props - Props do Radix `Tooltip.Root` (`open`, `defaultOpen`, `onOpenChange`…).
 * @returns {React.ReactElement} A raiz da dica.
 *
 * @example
 * <Tooltip>
 *   <TooltipTrigger asChild>
 *     <Button variant="outline">Passe o mouse</Button>
 *   </TooltipTrigger>
 *   <TooltipContent>Adicionar à biblioteca</TooltipContent>
 * </Tooltip>
 */
function Tooltip(props: TooltipProps) {
  const insideProvider = React.useContext(InsideProviderContext);
  const root = <TooltipPrimitive.Root data-slot="tooltip" {...props} />;

  return insideProvider ? root : <TooltipProvider>{root}</TooltipProvider>;
}

/**
 * Elemento que abre a dica. Com `asChild`, usa o filho como gatilho.
 *
 * @component
 * @param {TooltipTriggerProps} props - Props do Radix `Tooltip.Trigger`.
 * @returns {React.ReactElement} O gatilho.
 *
 * @example
 * <TooltipTrigger asChild><button>?</button></TooltipTrigger>
 */
function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/**
 * Conteúdo da dica, em superfície invertida (fundo `--foreground-strong`, texto
 * `--background`) e com seta.
 *
 * @component
 * @param {TooltipContentProps} props - Props do Radix `Tooltip.Content`.
 * @param {"top" | "right" | "bottom" | "left"} [props.side="top"] - Lado do gatilho.
 * @param {number} [props.sideOffset=4] - Distância (px) do gatilho.
 * @param {string} [props.className] - Classes extras.
 * @returns {React.ReactElement} O conteúdo em portal.
 *
 * @example
 * <TooltipContent side="right">Configurações</TooltipContent>
 */
function TooltipContent({
  className,
  sideOffset = 4,
  children,
  ...props
}: TooltipContentProps) {
  const container = usePortalContainer();

  return (
    <TooltipPrimitive.Portal container={container ?? undefined}>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={clsx(styles.content, className)}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className={styles.arrow} />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
