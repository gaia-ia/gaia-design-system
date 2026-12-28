import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => void;
};

/** Troca de visual da página inteira com um fade, onde o navegador permite. */
export const withTransition = (update: () => void) => {
  const doc = document as ViewTransitionDocument;
  const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isStill || !doc.startViewTransition) update();
  else doc.startViewTransition(() => flushSync(update));
};
