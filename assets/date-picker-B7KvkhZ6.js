const e=`import { DatePicker } from "@gaia-dev/ui";
import { useState } from "react";

export default function Example() {
  const [date, setDate] = useState<Date | undefined>();

  return (
    <div style={{ width: 280 }}>
      <DatePicker
        id="entrega"
        mode="single"
        label="Data de entrega"
        value={date}
        onValueChange={setDate}
        clearable
      />
    </div>
  );
}
`;export{e as default};
