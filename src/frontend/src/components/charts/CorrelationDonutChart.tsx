import type { CorrelationStats } from "@/backend";
import { COLORS } from "@/utils/chartColors";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface Props {
  data: CorrelationStats;
  compact?: boolean;
}

export function CorrelationDonutChart({ data, compact }: Props) {
  const diabetesStroke = Number(data.diabetesAndStroke);
  const strokeHD = Number(data.strokeAndHeartDisease);
  const diabetesHD = Number(data.diabetesAndHeartDisease);
  const allThree = Number(data.allThreeConditions);

  const chartData = [
    { name: "Diabetes + Stroke", value: diabetesStroke },
    { name: "Stroke + Heart Disease", value: strokeHD },
    { name: "Diabetes + Heart Disease", value: diabetesHD },
    { name: "All Three Conditions", value: allThree },
  ];

  const pieColors = [
    COLORS.amber,
    COLORS.rose,
    COLORS.withCondition,
    COLORS.navy,
  ];

  return (
    <ResponsiveContainer width="100%" height={compact ? 220 : 320}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={compact ? 50 : 70}
          outerRadius={compact ? 80 : 110}
          paddingAngle={3}
          dataKey="value"
          label={({ percent }: { percent: number }) =>
            percent > 0.05 ? `${(percent * 100).toFixed(1)}%` : ""
          }
          labelLine={false}
        >
          {chartData.map((entry, index) => (
            <Cell key={entry.name} fill={pieColors[index % pieColors.length]} />
          ))}
        </Pie>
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
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Outfit" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
