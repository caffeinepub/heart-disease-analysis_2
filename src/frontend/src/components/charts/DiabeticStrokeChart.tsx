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

// We'll use risk factors to show stroke proxy — diabetic vs non-diabetic patients with HD
// Since we don't have direct diabetic-stroke data in RiskFactorStats,
// we'll show a meaningful risk comparison based on available data
export function DiabeticStrokeChart({ data, compact }: Props) {
  // Calculate rates for smoking and diabetes proxies via risk factors
  const smokersTotal =
    Number(data.smokers.withCondition) + Number(data.smokers.withoutCondition);
  const nonSmokersTotal =
    Number(data.nonSmokers.withCondition) +
    Number(data.nonSmokers.withoutCondition);
  const drinkersTotal =
    Number(data.alcoholDrinkers.withCondition) +
    Number(data.alcoholDrinkers.withoutCondition);
  const nonDrinkersTotal =
    Number(data.nonDrinkers.withCondition) +
    Number(data.nonDrinkers.withoutCondition);

  const smokersRate =
    smokersTotal > 0
      ? (Number(data.smokers.withCondition) / smokersTotal) * 100
      : 0;
  const nonSmokersRate =
    nonSmokersTotal > 0
      ? (Number(data.nonSmokers.withCondition) / nonSmokersTotal) * 100
      : 0;
  const drinkersRate =
    drinkersTotal > 0
      ? (Number(data.alcoholDrinkers.withCondition) / drinkersTotal) * 100
      : 0;
  const nonDrinkersRate =
    nonDrinkersTotal > 0
      ? (Number(data.nonDrinkers.withCondition) / nonDrinkersTotal) * 100
      : 0;

  const chartData = [
    {
      group: "Smokers vs Non-Smokers",
      Smokers: Number.parseFloat(smokersRate.toFixed(2)),
      "Non-Smokers": Number.parseFloat(nonSmokersRate.toFixed(2)),
    },
    {
      group: "Drinkers vs Non-Drinkers",
      Drinkers: Number.parseFloat(drinkersRate.toFixed(2)),
      "Non-Drinkers": Number.parseFloat(nonDrinkersRate.toFixed(2)),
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
          dataKey="group"
          tick={{ fontSize: 11, fontFamily: "Outfit" }}
          tickLine={false}
          axisLine={{ stroke: "oklch(0.88 0.016 248)" }}
          width={120}
        />
        <YAxis
          tick={{ fontSize: 11, fontFamily: "Outfit" }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => `${v.toFixed(1)}%`}
          domain={[0, "auto"]}
        />
        <Tooltip
          contentStyle={{
            fontFamily: "Outfit",
            fontSize: 13,
            border: "1px solid oklch(0.88 0.016 248)",
            borderRadius: "6px",
          }}
          formatter={(value: number) => [`${value.toFixed(2)}%`, undefined]}
        />
        <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Outfit" }} />
        <Bar dataKey="Smokers" fill={COLORS.coral} radius={[4, 4, 0, 0]} />
        <Bar dataKey="Non-Smokers" fill={COLORS.green} radius={[4, 4, 0, 0]} />
        <Bar dataKey="Drinkers" fill={COLORS.amber} radius={[4, 4, 0, 0]} />
        <Bar
          dataKey="Non-Drinkers"
          fill={COLORS.lightBlue}
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
