import { ChartCard } from "@/components/ChartCard";
import { FilterPanel } from "@/components/FilterPanel";
import { KPICards } from "@/components/KPICards";
import { AgeHeartDiseaseChart } from "@/components/charts/AgeHeartDiseaseChart";
import { GenderHeartDiseaseChart } from "@/components/charts/GenderHeartDiseaseChart";
import {
  useAgeGroupDistribution,
  useGenderDistribution,
  useOverallStats,
} from "@/hooks/useQueries";
import { AlertCircle, ShieldCheck, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useOverallStats();
  const {
    data: genderData,
    isLoading: genderLoading,
    error: genderError,
  } = useGenderDistribution();
  const {
    data: ageData,
    isLoading: ageLoading,
    error: ageError,
  } = useAgeGroupDistribution();

  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/10 rounded-lg mt-0.5">
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground leading-tight">
              Cardiovascular Health Dashboard
            </h1>
            <p className="text-sm text-muted-foreground font-body mt-1 max-w-2xl">
              Population-level analysis of heart disease prevalence across
              demographic groups, lifestyle factors, and comorbid conditions.
              Data sourced from a comprehensive health survey dataset.
            </p>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants}>
        <KPICards data={stats} isLoading={statsLoading} />
      </motion.div>

      {/* Main content: charts + filter sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter sidebar */}
        <motion.div variants={itemVariants} className="lg:col-span-1">
          <FilterPanel />
        </motion.div>

        {/* Charts area */}
        <div className="lg:col-span-3 space-y-6">
          {/* Summary info cards */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 flex gap-3">
              <AlertCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground font-display">
                  Risk Insight
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  Men show higher cardiovascular risk compared to women across
                  all age groups.
                </p>
              </div>
            </div>
            <div className="bg-teal-50/50 border border-teal-100 rounded-lg p-4 flex gap-3">
              <TrendingUp className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground font-display">
                  Age Trend
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  Heart disease risk increases significantly after age 45 and
                  peaks at 65+.
                </p>
              </div>
            </div>
            <div className="bg-amber-50/50 border border-amber-100 rounded-lg p-4 flex gap-3">
              <ShieldCheck className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold text-foreground font-display">
                  Prevention
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  Lifestyle changes in diet, exercise, and smoking cessation
                  reduce risk by up to 80%.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Gender vs Heart Disease */}
          <motion.div variants={itemVariants}>
            <ChartCard
              title="Gender Distribution vs Heart Disease"
              subtitle="Comparison of heart disease prevalence between male and female populations"
              isLoading={genderLoading}
              error={genderError as Error | null}
              height={240}
            >
              {genderData && (
                <GenderHeartDiseaseChart data={genderData} compact />
              )}
            </ChartCard>
          </motion.div>

          {/* Age vs Heart Disease */}
          <motion.div variants={itemVariants}>
            <ChartCard
              title="Age Groups vs Heart Disease"
              subtitle="Heart disease prevalence across different age cohorts"
              isLoading={ageLoading}
              error={ageError as Error | null}
              height={240}
            >
              {ageData && <AgeHeartDiseaseChart data={ageData} compact />}
            </ChartCard>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
