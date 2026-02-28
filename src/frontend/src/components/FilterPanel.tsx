import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type AgeGroupKey, useFilters } from "@/context/FilterContext";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

const AGE_GROUP_OPTIONS: { value: AgeGroupKey; label: string }[] = [
  { value: "_18_24", label: "18–24" },
  { value: "_25_34", label: "25–34" },
  { value: "_35_44", label: "35–44" },
  { value: "_45_54", label: "45–54" },
  { value: "_55_64", label: "55–64" },
  { value: "_65_plus", label: "65+" },
];

export function FilterPanel() {
  const { filters, setFilter, resetFilters, hasActiveFilters } = useFilters();

  const toggleAgeGroup = (group: AgeGroupKey) => {
    const current = filters.ageGroups;
    const next = current.includes(group)
      ? current.filter((g) => g !== group)
      : [...current, group];
    setFilter("ageGroups", next);
  };

  const btnClass = (active: boolean) =>
    `px-3 py-1 rounded text-xs font-body font-medium transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
    }`;

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold font-display text-foreground">
            Filters
          </span>
          {hasActiveFilters && (
            <Badge variant="secondary" className="text-xs px-1.5 py-0.5">
              Active
            </Badge>
          )}
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="h-7 text-xs text-muted-foreground hover:text-foreground gap-1"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {/* Gender */}
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 font-body">
            Gender
          </legend>
          <div className="flex gap-1.5 flex-wrap">
            {(["all", "male", "female"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFilter("gender", g)}
                aria-pressed={filters.gender === g}
                className={btnClass(filters.gender === g)}
              >
                {g === "all" ? "All" : g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Age Groups */}
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 font-body">
            Age Groups
          </legend>
          <div className="flex gap-1.5 flex-wrap">
            {AGE_GROUP_OPTIONS.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => toggleAgeGroup(value)}
                aria-pressed={filters.ageGroups.includes(value)}
                className={`px-2.5 py-1 rounded text-xs font-body font-medium transition-colors ${
                  filters.ageGroups.includes(value)
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Race */}
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 font-body">
            Race
          </legend>
          <div className="flex gap-1.5 flex-wrap">
            {(
              ["all", "white", "black", "asian", "hispanic", "other"] as const
            ).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setFilter("race", r)}
                aria-pressed={filters.race === r}
                className={`px-2.5 py-1 rounded text-xs font-body font-medium transition-colors ${
                  filters.race === r
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {r === "all" ? "All" : r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Diabetes */}
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 font-body">
            Diabetes
          </legend>
          <div className="flex gap-1.5">
            {(["all", "yes", "no"] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setFilter("diabetes", d)}
                aria-pressed={filters.diabetes === d}
                className={btnClass(filters.diabetes === d)}
              >
                {d === "all"
                  ? "All"
                  : d === "yes"
                    ? "Diabetic"
                    : "Non-Diabetic"}
              </button>
            ))}
          </div>
        </fieldset>

        {/* Stroke */}
        <fieldset className="border-0 p-0 m-0">
          <legend className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 font-body">
            Stroke History
          </legend>
          <div className="flex gap-1.5">
            {(["all", "yes", "no"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFilter("stroke", s)}
                aria-pressed={filters.stroke === s}
                className={btnClass(filters.stroke === s)}
              >
                {s === "all"
                  ? "All"
                  : s === "yes"
                    ? "With Stroke"
                    : "No Stroke"}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="mt-4 text-xs text-muted-foreground font-body italic">
        Note: Filters apply proportional scaling to visualizations.
      </p>
    </div>
  );
}
