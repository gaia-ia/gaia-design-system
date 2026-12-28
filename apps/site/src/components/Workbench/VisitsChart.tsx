import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@gaia-dev/ui";
import { Bar, BarChart, XAxis } from "recharts";

const data = [
  { dia: "Seg", acessos: 120 },
  { dia: "Ter", acessos: 186 },
  { dia: "Qua", acessos: 164 },
  { dia: "Qui", acessos: 238 },
  { dia: "Sex", acessos: 205 },
  { dia: "Sáb", acessos: 92 },
  { dia: "Dom", acessos: 74 },
];

const config: ChartConfig = {
  acessos: { label: "Acessos", color: "var(--chart-1)" },
};

export default function VisitsChart() {
  return (
    <ChartContainer
      config={config}
      aria-label="Acessos por dia da semana"
      description="Segunda 120, terça 186, quarta 164, quinta 238, sexta 205, sábado 92, domingo 74."
      style={{ height: "100%" }}
    >
      <BarChart data={data}>
        <XAxis dataKey="dia" tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="acessos" fill="var(--color-acessos)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
