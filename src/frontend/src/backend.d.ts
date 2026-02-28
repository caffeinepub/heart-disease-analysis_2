import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BMIByDiabeticStatus {
    nonDiabetic: BMICategoryDistribution;
    diabetic: BMICategoryDistribution;
}
export interface GenderDistribution {
    other: Distribution;
    female: Distribution;
    male: Distribution;
}
export interface RaceDistribution {
    hispanic: Distribution;
    asian: Distribution;
    other: Distribution;
    black: Distribution;
    white: Distribution;
}
export interface RiskFactorStats {
    alcoholDrinkers: Distribution;
    smokers: Distribution;
    physicallyInactive: Distribution;
    nonDrinkers: Distribution;
    physicallyActive: Distribution;
    nonSmokers: Distribution;
}
export interface BMICategoryDistribution {
    underweight: Distribution;
    obese: Distribution;
    normal: Distribution;
    overweight: Distribution;
}
export interface Distribution {
    withoutCondition: bigint;
    withCondition: bigint;
}
export interface AgeGroupDistribution {
    _45_54: Distribution;
    _65_plus: Distribution;
    _18_24: Distribution;
    _35_44: Distribution;
    _55_64: Distribution;
    _25_34: Distribution;
}
export interface OverallStats {
    diabetesCount: bigint;
    heartDiseaseCount: bigint;
    strokeCount: bigint;
    totalRecords: bigint;
}
export interface HealthRatingDistribution {
    veryGood: Distribution;
    fair: Distribution;
    good: Distribution;
    poor: Distribution;
    excellent: Distribution;
}
export interface CorrelationStats {
    diabetesAndStroke: bigint;
    strokeAndHeartDisease: bigint;
    allThreeConditions: bigint;
    diabetesAndHeartDisease: bigint;
}
export interface backendInterface {
    getAgeGroupDistribution(): Promise<AgeGroupDistribution>;
    getBMIByDiabeticStatus(): Promise<BMIByDiabeticStatus>;
    getCorrelationStats(): Promise<CorrelationStats>;
    getGenderDistribution(): Promise<GenderDistribution>;
    getHealthRatingDistribution(): Promise<HealthRatingDistribution>;
    getOverallStats(): Promise<OverallStats>;
    getRaceDistribution(): Promise<RaceDistribution>;
    getRiskFactorStats(): Promise<RiskFactorStats>;
}
