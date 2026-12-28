const e=`import { DatePicker } from "@gaia-dev/ui";
import { useState } from "react";

export default function Example() {
  const [date, setDate] = useState<Date | undefined>();

  return (
    <div style={{ width: 280 }}>
      <DatePicker
        id="entrega"
        mode="single"
        language="pt"
        label="Data de entrega"
        placeholder="Escolha uma data"
        date={date}
        setDate={setDate}
      />
    </div>
  );
}
`;export{e as default};
