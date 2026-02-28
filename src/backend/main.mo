import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type OverallStats = {
    totalRecords : Nat;
    heartDiseaseCount : Nat;
    strokeCount : Nat;
    diabetesCount : Nat;
  };

  type Distribution = {
    withCondition : Nat;
    withoutCondition : Nat;
  };

  type AgeGroupDistribution = {
    _18_24 : Distribution;
    _25_34 : Distribution;
    _35_44 : Distribution;
    _45_54 : Distribution;
    _55_64 : Distribution;
    _65_plus : Distribution;
  };

  type GenderDistribution = {
    male : Distribution;
    female : Distribution;
    other : Distribution;
  };

  type RaceDistribution = {
    white : Distribution;
    black : Distribution;
    asian : Distribution;
    hispanic : Distribution;
    other : Distribution;
  };

  type HealthRatingDistribution = {
    excellent : Distribution;
    veryGood : Distribution;
    good : Distribution;
    fair : Distribution;
    poor : Distribution;
  };

  type RiskFactorStats = {
    smokers : Distribution;
    nonSmokers : Distribution;
    alcoholDrinkers : Distribution;
    nonDrinkers : Distribution;
    physicallyActive : Distribution;
    physicallyInactive : Distribution;
  };

  type CorrelationStats = {
    diabetesAndStroke : Nat;
    diabetesAndHeartDisease : Nat;
    strokeAndHeartDisease : Nat;
    allThreeConditions : Nat;
  };

  type BMICategoryDistribution = {
    underweight : Distribution;
    normal : Distribution;
    overweight : Distribution;
    obese : Distribution;
  };

  type BMIByDiabeticStatus = {
    diabetic : BMICategoryDistribution;
    nonDiabetic : BMICategoryDistribution;
  };

  type Statistics = {
    overallStats : OverallStats;
    genderDistribution : GenderDistribution;
    ageGroupDistribution : AgeGroupDistribution;
    raceDistribution : RaceDistribution;
    healthRatingDistribution : HealthRatingDistribution;
    riskFactorStats : RiskFactorStats;
    correlationStats : CorrelationStats;
    bmiByDiabeticStatus : BMIByDiabeticStatus;
  };

  func buildRealisticSampleData() : Statistics {
    {
      overallStats = buildOverallStats();
      genderDistribution = buildGenderDistribution();
      ageGroupDistribution = buildAgeGroupDistribution();
      raceDistribution = buildRaceDistribution();
      healthRatingDistribution = buildHealthRatingDistribution();
      riskFactorStats = buildRiskFactorStats();
      correlationStats = buildCorrelationStats();
      bmiByDiabeticStatus = buildBMIByDiabeticStatus();
    };
  };

  func buildOverallStats() : OverallStats {
    {
      totalRecords = 300_000;
      heartDiseaseCount = 45_000;
      strokeCount = 12_000;
      diabetesCount = 30_000;
    };
  };

  func buildGenderDistribution() : GenderDistribution {
    {
      male = { withCondition = 25_000; withoutCondition = 100_000 };
      female = { withCondition = 20_000; withoutCondition = 145_000 };
      other = { withCondition = 200; withoutCondition = 800 };
    };
  };

  func buildAgeGroupDistribution() : AgeGroupDistribution {
    {
      _18_24 = { withCondition = 1_500; withoutCondition = 30_000 };
      _25_34 = { withCondition = 3_000; withoutCondition = 40_000 };
      _35_44 = { withCondition = 4_500; withoutCondition = 35_000 };
      _45_54 = { withCondition = 7_000; withoutCondition = 25_000 };
      _55_64 = { withCondition = 12_000; withoutCondition = 10_000 };
      _65_plus = { withCondition = 17_000; withoutCondition = 5_000 };
    };
  };

  func buildRaceDistribution() : RaceDistribution {
    {
      white = { withCondition = 30_000; withoutCondition = 120_000 };
      black = { withCondition = 6_000; withoutCondition = 30_000 };
      asian = { withCondition = 2_000; withoutCondition = 20_000 };
      hispanic = { withCondition = 4_000; withoutCondition = 25_000 };
      other = { withCondition = 1_000; withoutCondition = 10_000 };
    };
  };

  func buildHealthRatingDistribution() : HealthRatingDistribution {
    {
      excellent = { withCondition = 2_000; withoutCondition = 50_000 };
      veryGood = { withCondition = 6_000; withoutCondition = 60_000 };
      good = { withCondition = 12_000; withoutCondition = 60_000 };
      fair = { withCondition = 15_000; withoutCondition = 40_000 };
      poor = { withCondition = 10_000; withoutCondition = 5_000 };
    };
  };

  func buildRiskFactorStats() : RiskFactorStats {
    {
      smokers = { withCondition = 20_000; withoutCondition = 50_000 };
      nonSmokers = { withCondition = 25_000; withoutCondition = 205_000 };
      alcoholDrinkers = { withCondition = 30_000; withoutCondition = 180_000 };
      nonDrinkers = { withCondition = 15_000; withoutCondition = 75_000 };
      physicallyActive = { withCondition = 20_000; withoutCondition = 170_000 };
      physicallyInactive = { withCondition = 25_000; withoutCondition = 85_000 };
    };
  };

  func buildCorrelationStats() : CorrelationStats {
    {
      diabetesAndStroke = 3_500;
      diabetesAndHeartDisease = 10_000;
      strokeAndHeartDisease = 7_000;
      allThreeConditions = 2_500;
    };
  };

  func buildBMIByDiabeticStatus() : BMIByDiabeticStatus {
    {
      diabetic = {
        underweight = { withCondition = 500; withoutCondition = 1_000 };
        normal = { withCondition = 8_000; withoutCondition = 6_500 };
        overweight = { withCondition = 12_000; withoutCondition = 7_500 };
        obese = { withCondition = 25_000; withoutCondition = 10_000 };
      };
      nonDiabetic = {
        underweight = { withCondition = 500; withoutCondition = 2_000 };
        normal = { withCondition = 9_000; withoutCondition = 50_000 };
        overweight = { withCondition = 13_000; withoutCondition = 80_000 };
        obese = { withCondition = 22_000; withoutCondition = 120_000 };
      };
    };
  };

  let statistics = Map.empty<Text, Statistics>();

  let realisticSampleData : Statistics = buildRealisticSampleData();

  statistics.add("default", realisticSampleData);

  public query ({ caller }) func getOverallStats() : async OverallStats {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.overallStats };
    };
  };

  public query ({ caller }) func getGenderDistribution() : async GenderDistribution {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.genderDistribution };
    };
  };

  public query ({ caller }) func getAgeGroupDistribution() : async AgeGroupDistribution {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.ageGroupDistribution };
    };
  };

  public query ({ caller }) func getRaceDistribution() : async RaceDistribution {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.raceDistribution };
    };
  };

  public query ({ caller }) func getHealthRatingDistribution() : async HealthRatingDistribution {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.healthRatingDistribution };
    };
  };

  public query ({ caller }) func getRiskFactorStats() : async RiskFactorStats {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.riskFactorStats };
    };
  };

  public query ({ caller }) func getCorrelationStats() : async CorrelationStats {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.correlationStats };
    };
  };

  public query ({ caller }) func getBMIByDiabeticStatus() : async BMIByDiabeticStatus {
    switch (statistics.get("default")) {
      case (null) { Runtime.trap("No statistics found") };
      case (?stats) { stats.bmiByDiabeticStatus };
    };
  };
};
