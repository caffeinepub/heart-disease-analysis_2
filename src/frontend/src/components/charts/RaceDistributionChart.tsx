import type { RaceDistribution } from "@/backend";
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
  data: RaceDistribution;
  compact?: boolean;
}

export function RaceDistributionChart({ data, compact }: Props) {
  const chartData = [
    {
      race: "White",
      "With HD": Number(data.white.withCondition),
      "Without HD": Number(data.white.withoutCondition),
    },
    {
      race: "Black",
      "With HD": Number(data.black.withCondition),
      "Without HD": Number(data.black.withoutCondition),
    },
    {
      race: "Hispanic",
      "With HD": Number(data.hispanic.withCondition),
      "Without HD": Number(data.hispanic.withoutCondition),
    },
    {
      race: "Asian",
      "With HD": Number(data.asian.withCondition),
      "Without HD": Number(data.asian.withoutCondition),
    },
    {
      race: "Other",
      "With HD": Number(data.other.withCondition),
      "Without HD": Number(data.other.withoutCondition),
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={compact ? 220 : 320}>
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ top: 8, right: 24, left: 16, bottom: 4 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.88 0.016 248)"
          horizontal={false}
        />
        <XAxis
          type="number"
          tick={{ fontSize: 11, fontFamily: "Outfit" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v)}
        />
        <YAxis
          type="category"
          dataKey="race"
          tick={{ fontSize: 12, fontFamily: "Outfit" }}
          tickLine={false}
          axisLine={false}
          width={68}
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
          radius={[0, 4, 4, 0]}
        />
        <Bar
          dataKey="Without HD"
          fill={COLORS.withoutCondition}
          radius={[0, 4, 4, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
