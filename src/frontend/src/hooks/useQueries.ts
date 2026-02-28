import { useQuery } from "@tanstack/react-query";
import type {
  AgeGroupDistribution,
  BMIByDiabeticStatus,
  CorrelationStats,
  GenderDistribution,
  HealthRatingDistribution,
  OverallStats,
  RaceDistribution,
  RiskFactorStats,
} from "../backend";
import { useActor } from "./useActor";

export function useOverallStats() {
  const { actor, isFetching } = useActor();
  return useQuery<OverallStats>({
    queryKey: ["overallStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getOverallStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGenderDistribution() {
  const { actor, isFetching } = useActor();
  return useQuery<GenderDistribution>({
    queryKey: ["genderDistribution"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getGenderDistribution();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAgeGroupDistribution() {
  const { actor, isFetching } = useActor();
  return useQuery<AgeGroupDistribution>({
    queryKey: ["ageGroupDistribution"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getAgeGroupDistribution();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRaceDistribution() {
  const { actor, isFetching } = useActor();
  return useQuery<RaceDistribution>({
    queryKey: ["raceDistribution"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getRaceDistribution();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useHealthRatingDistribution() {
  const { actor, isFetching } = useActor();
  return useQuery<HealthRatingDistribution>({
    queryKey: ["healthRatingDistribution"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getHealthRatingDistribution();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useRiskFactorStats() {
  const { actor, isFetching } = useActor();
  return useQuery<RiskFactorStats>({
    queryKey: ["riskFactorStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getRiskFactorStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useCorrelationStats() {
  const { actor, isFetching } = useActor();
  return useQuery<CorrelationStats>({
    queryKey: ["correlationStats"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getCorrelationStats();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useBMIByDiabeticStatus() {
  const { actor, isFetching } = useActor();
  return useQuery<BMIByDiabeticStatus>({
    queryKey: ["bmiByDiabeticStatus"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getBMIByDiabeticStatus();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}
