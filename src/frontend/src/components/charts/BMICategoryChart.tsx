import type { BMIByDiabeticStatus } from "@/backend";
import { COLORS } from "@/utils/chartColors";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  data: BMIByDiabeticStatus;
  compact?: boolean;
}

export function BMICategoryChart({ data, compact }: Props) {
  const diabeticTotal = (key: keyof typeof data.diabetic) =>
    Number(data.diabetic[key].withCondition) +
    Number(data.diabetic[key].withoutCondition);
  const nonDiabeticTotal = (key: keyof typeof data.nonDiabetic) =>
    Number(data.nonDiabetic[key].withCondition) +
    Number(data.nonDiabetic[key].withoutCondition);

  const chartData = [
    {
      bmi: "Underweight",
      Diabetic: diabeticTotal("underweight"),
      "Non-Diabetic": nonDiabeticTotal("underweight"),
    },
    {
      bmi: "Normal",
      Diabetic: diabeticTotal("normal"),
      "Non-Diabetic": nonDiabeticTotal("normal"),
    },
    {
      bmi: "Overweight",
      Diabetic: diabeticTotal("overweight"),
      "Non-Diabetic": nonDiabeticTotal("overweight"),
    },
    {
      bmi: "Obese",
      Diabetic: diabeticTotal("obese"),
      "Non-Diabetic": nonDiabeticTotal("obese"),
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={compact ? 220 : 300}>
      <BarChart
        data={chartData}
        margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.016 248)" />
        <XAxis
          dataKey="bmi"
          tick={{ fontSize: 12, fontFamily: "Outfit" }}
          tickLine={false}
          axisLine={{ stroke: "oklch(0.88 0.016 248)" }}
        />
        <YAxis
          tick={{ fontSize: 11, fontFamily: "Outfit" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v)}
        />
        <Tooltip
          contentStyle={{
            fontFamily: "Outfit",
            fontSize: 13,
            border: "1px solid oklch(0.88 0.016 248)",
            borderRadius: "6px",
          }}
          formatter={(value: number) => [value.toLocaleString(), undefined]}
        />
        <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Outfit" }} />
        <Bar dataKey="Diabetic" stackId="a" fill={COLORS.withCondition} />
        <Bar
          dataKey="Non-Diabetic"
          stackId="a"
          fill={COLORS.withoutCondition}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
