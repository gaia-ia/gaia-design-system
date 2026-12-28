import { Button } from "@gaia-dev/ui";
import { CheckIcon, CopyIcon } from "lucide-react";
import { useEffect, useState } from "react";

type CopyButtonProps = {
  text: string;
  /** O que vai ser copiado, para o leitor de tela. */
  label: string;
  className?: string;
};

export const CopyButton = ({ text, label, className }: CopyButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setIsCopied(true);
  };

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className={className}
      aria-label={isCopied ? "Copiado" : label}
      onClick={copy}
    >
      {isCopied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
    </Button>
  );
};
