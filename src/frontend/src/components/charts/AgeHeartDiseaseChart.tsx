import type { AgeGroupDistribution } from "@/backend";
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
  data: AgeGroupDistribution;
  compact?: boolean;
}

export function AgeHeartDiseaseChart({ data, compact }: Props) {
  const chartData = [
    {
      age: "18–24",
      "With HD": Number(data._18_24.withCondition),
      "Without HD": Number(data._18_24.withoutCondition),
    },
    {
      age: "25–34",
      "With HD": Number(data._25_34.withCondition),
      "Without HD": Number(data._25_34.withoutCondition),
    },
    {
      age: "35–44",
      "With HD": Number(data._35_44.withCondition),
      "Without HD": Number(data._35_44.withoutCondition),
    },
    {
      age: "45–54",
      "With HD": Number(data._45_54.withCondition),
      "Without HD": Number(data._45_54.withoutCondition),
    },
    {
      age: "55–64",
      "With HD": Number(data._55_64.withCondition),
      "Without HD": Number(data._55_64.withoutCondition),
    },
    {
      age: "65+",
      "With HD": Number(data._65_plus.withCondition),
      "Without HD": Number(data._65_plus.withoutCondition),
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
          dataKey="age"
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
            boxShadow: "0 4px 12px oklch(0.26 0.09 252 / 0.12)",
          }}
          formatter={(value: number) => [value.toLocaleString(), undefined]}
        />
        <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Outfit" }} />
        <Bar
          dataKey="With HD"
          fill={COLORS.withCondition}
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="Without HD"
          fill={COLORS.withoutCondition}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
