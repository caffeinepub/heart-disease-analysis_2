import type { RiskFactorStats } from "@/backend";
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
  data: RiskFactorStats;
  compact?: boolean;
}

export function PhysicalActivityChart({ data, compact }: Props) {
  const chartData = [
    {
      category: "Physically Active",
      "With HD": Number(data.physicallyActive.withCondition),
      "Without HD": Number(data.physicallyActive.withoutCondition),
    },
    {
      category: "Physically Inactive",
      "With HD": Number(data.physicallyInactive.withCondition),
      "Without HD": Number(data.physicallyInactive.withoutCondition),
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
          dataKey="category"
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
