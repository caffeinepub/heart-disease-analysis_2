import { ChartCard } from "@/components/ChartCard";
import { AgeHeartDiseaseChart } from "@/components/charts/AgeHeartDiseaseChart";
import { BMIAgeChart } from "@/components/charts/BMIAgeChart";
import { BMICategoryChart } from "@/components/charts/BMICategoryChart";
import { CorrelationDonutChart } from "@/components/charts/CorrelationDonutChart";
import { DiabeticStrokeChart } from "@/components/charts/DiabeticStrokeChart";
import { GenderHeartDiseaseChart } from "@/components/charts/GenderHeartDiseaseChart";
import { HealthRatingChart } from "@/components/charts/HealthRatingChart";
import { PhysicalActivityChart } from "@/components/charts/PhysicalActivityChart";
import { RaceDistributionChart } from "@/components/charts/RaceDistributionChart";
import { SmokingAlcoholChart } from "@/components/charts/SmokingAlcoholChart";
import {
  useAgeGroupDistribution,
  useBMIByDiabeticStatus,
  useCorrelationStats,
  useGenderDistribution,
  useHealthRatingDistribution,
  useRaceDistribution,
  useRiskFactorStats,
} from "@/hooks/useQueries";
import { BarChart3 } from "lucide-react";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export function VisualizationsPage() {
  const {
    data: genderData,
    isLoading: gL,
    error: gE,
  } = useGenderDistribution();
  const { data: ageData, isLoading: aL, error: aE } = useAgeGroupDistribution();
  const { data: riskData, isLoading: rL, error: rE } = useRiskFactorStats();
  const { data: raceData, isLoading: rcL, error: rcE } = useRaceDistribution();
  const {
    data: healthData,
    isLoading: hL,
    error: hE,
  } = useHealthRatingDistribution();
  const { data: bmiData, isLoading: bL, error: bE } = useBMIByDiabeticStatus();
  const { data: corrData, isLoading: cL, error: cE } = useCorrelationStats();

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/10 rounded-lg mt-0.5">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground leading-tight">
              Data Visualizations
            </h1>
            <p className="text-sm text-muted-foreground font-body mt-1 max-w-2xl">
              Ten comprehensive visualizations exploring heart disease from
              demographic, lifestyle, and clinical perspectives. Hover over
              charts to see detailed values.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Visualization Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Gender vs Heart Disease */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="1. Gender vs Heart Disease"
            subtitle="Grouped bar chart comparing male, female, and other gender groups"
            isLoading={gL}
            error={gE as Error | null}
            height={300}
          >
            {genderData && <GenderHeartDiseaseChart data={genderData} />}
          </ChartCard>
        </motion.div>

        {/* 2. Age vs Heart Disease */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="2. Age Group vs Heart Disease"
            subtitle="Distribution of heart disease across six age cohorts"
            isLoading={aL}
            error={aE as Error | null}
            height={300}
          >
            {ageData && <AgeHeartDiseaseChart data={ageData} />}
          </ChartCard>
        </motion.div>

        {/* 3. Diabetic vs Stroke */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="3. Risk Factor Rate by Lifestyle Group"
            subtitle="Heart disease rate (%) comparing smokers, non-smokers, drinkers, non-drinkers"
            isLoading={rL}
            error={rE as Error | null}
            height={300}
          >
            {riskData && <DiabeticStrokeChart data={riskData} />}
          </ChartCard>
        </motion.div>

        {/* 4. Smoking & Alcohol Impact */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="4. Smoking & Alcohol Impact on Heart Disease"
            subtitle="Absolute counts of patients with/without heart disease by lifestyle"
            isLoading={rL}
            error={rE as Error | null}
            height={300}
          >
            {riskData && <SmokingAlcoholChart data={riskData} />}
          </ChartCard>
        </motion.div>

        {/* 5. Physical Activity */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="5. Physical Activity vs Heart Disease"
            subtitle="Comparison of heart disease prevalence between active and inactive groups"
            isLoading={rL}
            error={rE as Error | null}
            height={300}
          >
            {riskData && <PhysicalActivityChart data={riskData} />}
          </ChartCard>
        </motion.div>

        {/* 6. Race-wise Heart Disease */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="6. Race-wise Heart Disease Distribution"
            subtitle="Horizontal bar chart showing prevalence across racial demographics"
            isLoading={rcL}
            error={rcE as Error | null}
            height={320}
          >
            {raceData && <RaceDistributionChart data={raceData} />}
          </ChartCard>
        </motion.div>

        {/* 7. General Health vs Heart Disease */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="7. General Health Rating vs Heart Disease"
            subtitle="Self-reported health status and its correlation with cardiovascular disease"
            isLoading={hL}
            error={hE as Error | null}
            height={300}
          >
            {healthData && <HealthRatingChart data={healthData} />}
          </ChartCard>
        </motion.div>

        {/* 8. Age vs BMI vs Diabetic */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="8. BMI Category by Diabetic Status & Heart Disease"
            subtitle="Grouped bar showing BMI distribution across diabetic/non-diabetic patients"
            isLoading={bL}
            error={bE as Error | null}
            height={320}
          >
            {bmiData && <BMIAgeChart data={bmiData} />}
          </ChartCard>
        </motion.div>

        {/* 9. Correlation Donut */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="9. Stroke Among Diabetes + Heart Disease Patients"
            subtitle="Donut chart showing overlapping conditions: diabetes, stroke, and heart disease"
            isLoading={cL}
            error={cE as Error | null}
            height={320}
          >
            {corrData && <CorrelationDonutChart data={corrData} />}
          </ChartCard>
        </motion.div>

        {/* 10. BMI Category Distribution by Diabetic Status */}
        <motion.div variants={itemVariants}>
          <ChartCard
            title="10. BMI Category Distribution by Diabetic Status"
            subtitle="Stacked bar chart comparing BMI categories between diabetic and non-diabetic groups"
            isLoading={bL}
            error={bE as Error | null}
            height={300}
          >
            {bmiData && <BMICategoryChart data={bmiData} />}
          </ChartCard>
        </motion.div>
      </div>
    </motion.div>
  );
}
