import styles from "./styles.module.css";

/**
 * Classe do visual do `NavigationMenuTrigger`. Use em links de primeiro
 * nível para que fiquem iguais aos gatilhos (equivale ao
 * `navigationMenuTriggerStyle()` do shadcn, aqui como string).
 *
 * @example
 * <NavigationMenuLink asChild className={navigationMenuTriggerStyle}>
 *   <a href="/docs">Documentação</a>
 * </NavigationMenuLink>
 */
export const navigationMenuTriggerStyle: string = styles.trigger;
