import type { HealthRatingDistribution } from "@/backend";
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
  data: HealthRatingDistribution;
  compact?: boolean;
}

export function HealthRatingChart({ data, compact }: Props) {
  const chartData = [
    {
      rating: "Excellent",
      "With HD": Number(data.excellent.withCondition),
      "Without HD": Number(data.excellent.withoutCondition),
    },
    {
      rating: "Very Good",
      "With HD": Number(data.veryGood.withCondition),
      "Without HD": Number(data.veryGood.withoutCondition),
    },
    {
      rating: "Good",
      "With HD": Number(data.good.withCondition),
      "Without HD": Number(data.good.withoutCondition),
    },
    {
      rating: "Fair",
      "With HD": Number(data.fair.withCondition),
      "Without HD": Number(data.fair.withoutCondition),
    },
    {
      rating: "Poor",
      "With HD": Number(data.poor.withCondition),
      "Without HD": Number(data.poor.withoutCondition),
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
          dataKey="rating"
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
