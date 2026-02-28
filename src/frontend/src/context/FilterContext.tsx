import { type ReactNode, createContext, useContext, useState } from "react";

export type GenderFilter = "all" | "male" | "female";
export type DiabetesFilter = "all" | "yes" | "no";
export type StrokeFilter = "all" | "yes" | "no";
export type AgeGroupKey =
  | "_18_24"
  | "_25_34"
  | "_35_44"
  | "_45_54"
  | "_55_64"
  | "_65_plus";
export type RaceKey =
  | "all"
  | "white"
  | "black"
  | "asian"
  | "hispanic"
  | "other";

export interface Filters {
  gender: GenderFilter;
  ageGroups: AgeGroupKey[];
  race: RaceKey;
  diabetes: DiabetesFilter;
  stroke: StrokeFilter;
}

interface FilterContextValue {
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;
  hasActiveFilters: boolean;
}

const defaultFilters: Filters = {
  gender: "all",
  ageGroups: [],
  race: "all",
  diabetes: "all",
  stroke: "all",
};

const FilterContext = createContext<FilterContextValue | null>(null);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(defaultFilters);

  const setFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  const hasActiveFilters =
    filters.gender !== "all" ||
    filters.ageGroups.length > 0 ||
    filters.race !== "all" ||
    filters.diabetes !== "all" ||
    filters.stroke !== "all";

  return (
    <FilterContext.Provider
      value={{ filters, setFilter, resetFilters, hasActiveFilters }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilters must be used within FilterProvider");
  return ctx;
}
