const o=`import { ColorPicker } from "@gaia-dev/ui";
import { useState } from "react";

export default function Example() {
  const [color, setColor] = useState("#9c4a22");

  return (
    <ColorPicker
      id="cor"
      label="Cor de destaque"
      value={color}
      onChange={setColor}
    />
  );
}
`;export{o as default};
