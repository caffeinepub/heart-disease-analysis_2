import { Skeleton } from "@/components/ui/skeleton";
import type { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  subtitle?: string;
  isLoading?: boolean;
  error?: Error | null;
  children: ReactNode;
  className?: string;
  height?: number;
}

export function ChartCard({
  title,
  subtitle,
  isLoading,
  error,
  children,
  className = "",
  height = 300,
}: ChartCardProps) {
  return (
    <div
      className={`chart-card-shadow bg-card rounded-lg border border-border p-5 ${className}`}
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-foreground font-display leading-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-0.5 font-body">
            {subtitle}
          </p>
        )}
      </div>

      {isLoading ? (
        <div style={{ height }} className="flex flex-col gap-3 justify-end">
          <Skeleton className="h-4 w-3/4 rounded" />
          <div className="flex items-end gap-2 h-full">
            {["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((id) => (
              <Skeleton
                key={id}
                className="flex-1 rounded-t"
                style={{ height: "50%" }}
              />
            ))}
          </div>
        </div>
      ) : error ? (
        <div
          style={{ height }}
          className="flex items-center justify-center text-muted-foreground text-sm font-body"
        >
          <div className="text-center space-y-1">
            <p className="text-destructive font-medium">Failed to load data</p>
            <p className="text-xs text-muted-foreground">{error.message}</p>
          </div>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
