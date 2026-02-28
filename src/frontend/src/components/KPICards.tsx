import type { OverallStats } from "@/backend";
import { Skeleton } from "@/components/ui/skeleton";
import { Activity, Heart, Pill, Users } from "lucide-react";

interface KPICardsProps {
  data?: OverallStats;
  isLoading: boolean;
}

interface KPICardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  accent: string;
}

function KPICard({ icon, label, value, sub, accent }: KPICardProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-5 relative overflow-hidden chart-card-shadow">
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-[0.06]"
        style={{ background: accent }}
      />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide font-body mb-1">
            {label}
          </p>
          <p
            className="text-2xl font-bold font-display"
            style={{ color: accent }}
          >
            {value}
          </p>
          {sub && (
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              {sub}
            </p>
          )}
        </div>
        <div className="p-2.5 rounded-lg" style={{ background: `${accent}18` }}>
          <div style={{ color: accent }}>{icon}</div>
        </div>
      </div>
    </div>
  );
}

export function KPICards({ data, isLoading }: KPICardsProps) {
  if (isLoading || !data) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {["kpi-1", "kpi-2", "kpi-3", "kpi-4"].map((id) => (
          <div
            key={id}
            className="bg-card rounded-lg border border-border p-5 space-y-3"
          >
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-32" />
          </div>
        ))}
      </div>
    );
  }

  const total = Number(data.totalRecords);
  const hdCount = Number(data.heartDiseaseCount);
  const strokeCount = Number(data.strokeCount);
  const diabetesCount = Number(data.diabetesCount);

  const hdRate = total > 0 ? ((hdCount / total) * 100).toFixed(1) : "0.0";
  const strokeRate =
    total > 0 ? ((strokeCount / total) * 100).toFixed(1) : "0.0";
  const diabetesRate =
    total > 0 ? ((diabetesCount / total) * 100).toFixed(1) : "0.0";

  const kpis = [
    {
      icon: <Users className="h-5 w-5" />,
      label: "Total Records",
      value:
        total >= 1000
          ? `${(total / 1000).toFixed(1)}K`
          : total.toLocaleString(),
      sub: `${total.toLocaleString()} patients analyzed`,
      accent: "oklch(0.42 0.16 252)",
    },
    {
      icon: <Heart className="h-5 w-5" />,
      label: "Heart Disease Rate",
      value: `${hdRate}%`,
      sub: `${hdCount.toLocaleString()} patients affected`,
      accent: "oklch(0.52 0.21 345)",
    },
    {
      icon: <Activity className="h-5 w-5" />,
      label: "Stroke Rate",
      value: `${strokeRate}%`,
      sub: `${strokeCount.toLocaleString()} stroke cases`,
      accent: "oklch(0.68 0.18 32)",
    },
    {
      icon: <Pill className="h-5 w-5" />,
      label: "Diabetes Rate",
      value: `${diabetesRate}%`,
      sub: `${diabetesCount.toLocaleString()} diabetic patients`,
      accent: "oklch(0.56 0.13 162)",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi) => (
        <KPICard key={kpi.label} {...kpi} />
      ))}
    </div>
  );
}
