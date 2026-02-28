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

export function BMIAgeChart({ data, compact }: Props) {
  const chartData = [
    {
      bmi: "Underweight",
      "Diabetic w/ HD": Number(data.diabetic.underweight.withCondition),
      "Diabetic w/o HD": Number(data.diabetic.underweight.withoutCondition),
      "Non-Diabetic w/ HD": Number(data.nonDiabetic.underweight.withCondition),
      "Non-Diabetic w/o HD": Number(
        data.nonDiabetic.underweight.withoutCondition,
      ),
    },
    {
      bmi: "Normal",
      "Diabetic w/ HD": Number(data.diabetic.normal.withCondition),
      "Diabetic w/o HD": Number(data.diabetic.normal.withoutCondition),
      "Non-Diabetic w/ HD": Number(data.nonDiabetic.normal.withCondition),
      "Non-Diabetic w/o HD": Number(data.nonDiabetic.normal.withoutCondition),
    },
    {
      bmi: "Overweight",
      "Diabetic w/ HD": Number(data.diabetic.overweight.withCondition),
      "Diabetic w/o HD": Number(data.diabetic.overweight.withoutCondition),
      "Non-Diabetic w/ HD": Number(data.nonDiabetic.overweight.withCondition),
      "Non-Diabetic w/o HD": Number(
        data.nonDiabetic.overweight.withoutCondition,
      ),
    },
    {
      bmi: "Obese",
      "Diabetic w/ HD": Number(data.diabetic.obese.withCondition),
      "Diabetic w/o HD": Number(data.diabetic.obese.withoutCondition),
      "Non-Diabetic w/ HD": Number(data.nonDiabetic.obese.withCondition),
      "Non-Diabetic w/o HD": Number(data.nonDiabetic.obese.withoutCondition),
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={compact ? 220 : 320}>
      <BarChart
        data={chartData}
        margin={{ top: 8, right: 16, left: 0, bottom: 4 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.016 248)" />
        <XAxis
          dataKey="bmi"
          tick={{ fontSize: 11, fontFamily: "Outfit" }}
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
            fontSize: 12,
            border: "1px solid oklch(0.88 0.016 248)",
            borderRadius: "6px",
          }}
          formatter={(value: number) => [value.toLocaleString(), undefined]}
        />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Outfit" }} />
        <Bar
          dataKey="Diabetic w/ HD"
          fill={COLORS.withCondition}
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="Diabetic w/o HD"
          fill={COLORS.amber}
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="Non-Diabetic w/ HD"
          fill={COLORS.lightBlue}
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="Non-Diabetic w/o HD"
          fill={COLORS.withoutCondition}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
