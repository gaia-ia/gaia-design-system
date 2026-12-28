const o=`import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@gaia-dev/ui";
import { DownloadIcon } from "lucide-react";

export default function Example() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Baixar">
            <DownloadIcon aria-hidden />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Baixar</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
`;export{o as default};
