import { ChartCard } from "@/components/ChartCard";
import { AgeHeartDiseaseChart } from "@/components/charts/AgeHeartDiseaseChart";
import { CorrelationDonutChart } from "@/components/charts/CorrelationDonutChart";
import { GenderHeartDiseaseChart } from "@/components/charts/GenderHeartDiseaseChart";
import { PhysicalActivityChart } from "@/components/charts/PhysicalActivityChart";
import { RaceDistributionChart } from "@/components/charts/RaceDistributionChart";
import { SmokingAlcoholChart } from "@/components/charts/SmokingAlcoholChart";
import {
  useAgeGroupDistribution,
  useCorrelationStats,
  useGenderDistribution,
  useRaceDistribution,
  useRiskFactorStats,
} from "@/hooks/useQueries";
import { BookOpen, CheckCircle2 } from "lucide-react";
import { type Variants, motion } from "motion/react";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const sceneVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

interface StorySceneProps {
  sceneNumber: number;
  title: string;
  narrative: string;
  children: React.ReactNode;
}

function StoryScene({
  sceneNumber,
  title,
  narrative,
  children,
}: StorySceneProps) {
  return (
    <motion.div
      variants={sceneVariants}
      className="bg-card rounded-lg border border-border overflow-hidden chart-card-shadow"
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
    >
      <div className="flex">
        {/* Left accent + scene number */}
        <div className="w-1 shrink-0 bg-gradient-to-b from-primary via-primary/70 to-primary/30" />
        <div className="flex-1 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 shrink-0">
              <span className="text-xs font-bold text-primary font-display">
                {sceneNumber}
              </span>
            </div>
            <h2 className="text-base font-bold font-display text-foreground">
              {title}
            </h2>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6 max-w-2xl">
            {narrative}
          </p>
          {children}
        </div>
      </div>
    </motion.div>
  );
}

export function DataStoryPage() {
  const {
    data: genderData,
    isLoading: gL,
    error: gE,
  } = useGenderDistribution();
  const { data: ageData, isLoading: aL, error: aE } = useAgeGroupDistribution();
  const { data: corrData, isLoading: cL, error: cE } = useCorrelationStats();
  const { data: riskData, isLoading: rL, error: rE } = useRiskFactorStats();
  const { data: raceData, isLoading: rcL, error: rcE } = useRaceDistribution();

  const recommendations = [
    "Targeted screening programs for men over 45 with multiple risk factors",
    "Diabetes management protocols to reduce cardiovascular complication risk",
    "Smoking cessation programs integrated with cardiovascular care pathways",
    "Physical activity incentive programs for sedentary populations",
    "Community health initiatives tailored to high-prevalence racial demographics",
    "Annual cardiovascular risk assessments for patients with fair or poor general health",
    "Integrated stroke prevention within diabetic patient management plans",
  ];

  return (
    <motion.div
      className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={sceneVariants}>
        <div className="flex items-start gap-3 mb-2">
          <div className="p-2 bg-primary/10 rounded-lg mt-0.5">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground">
              The Heart Disease Story
            </h1>
            <p className="text-sm text-muted-foreground font-body mt-1 max-w-2xl">
              A narrative journey through our dataset — uncovering patterns,
              risk factors, and actionable insights to support preventive
              cardiovascular healthcare.
            </p>
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          {[1, 2, 3, 4, 5, 6, 7].map((num) => (
            <div key={num} className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
                <span className="text-[10px] font-bold text-primary">
                  {num}
                </span>
              </div>
              {num < 7 && (
                <div className="w-4 h-px bg-border hidden sm:block" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scene 1: Gender Impact */}
      <StoryScene
        sceneNumber={1}
        title="Gender Impact on Heart Disease"
        narrative="Our analysis reveals a clear gender disparity in cardiovascular health. Male patients show consistently higher rates of heart disease compared to female patients across all demographic segments. This pattern may be influenced by hormonal differences, behavioral risk factors, and historically lower preventive care engagement among men. These findings underscore the need for gender-targeted screening and outreach programs."
      >
        <ChartCard
          title="Gender Distribution vs Heart Disease"
          isLoading={gL}
          error={gE as Error | null}
          height={260}
          className="border-0 shadow-none p-0"
        >
          {genderData && <GenderHeartDiseaseChart data={genderData} />}
        </ChartCard>
      </StoryScene>

      {/* Scene 2: Age Trends */}
      <StoryScene
        sceneNumber={2}
        title="Age Trends and Risk Groups"
        narrative="Heart disease risk displays a clear age-dependent trajectory. Patients under 35 show minimal prevalence, but risk accelerates sharply after 45 years of age. The 65+ cohort bears the highest burden, with heart disease cases far exceeding younger groups. This exponential relationship between age and cardiovascular risk makes age the single strongest demographic predictor in our dataset — a critical consideration for resource allocation in preventive care."
      >
        <ChartCard
          title="Age Group vs Heart Disease"
          isLoading={aL}
          error={aE as Error | null}
          height={260}
          className="border-0 shadow-none p-0"
        >
          {ageData && <AgeHeartDiseaseChart data={ageData} />}
        </ChartCard>
      </StoryScene>

      {/* Scene 3: Diabetes & Stroke */}
      <StoryScene
        sceneNumber={3}
        title="Diabetes and Stroke Correlation"
        narrative="The data reveals a powerful interplay between diabetes, stroke, and heart disease — three conditions that frequently co-occur. Patients with diabetes face significantly elevated risks of both stroke and cardiovascular disease. The overlap between all three conditions represents a particularly vulnerable patient population requiring intensive multi-disciplinary management. Integrated care pathways addressing metabolic and cardiovascular risks simultaneously show the greatest potential for impact."
      >
        <ChartCard
          title="Overlapping Conditions: Diabetes, Stroke & Heart Disease"
          isLoading={cL}
          error={cE as Error | null}
          height={280}
          className="border-0 shadow-none p-0"
        >
          {corrData && <CorrelationDonutChart data={corrData} />}
        </ChartCard>
      </StoryScene>

      {/* Scene 4: Lifestyle Factors */}
      <StoryScene
        sceneNumber={4}
        title="Lifestyle Factors: Smoking & Alcohol"
        narrative="Behavioral risk factors play a significant role in cardiovascular outcomes. Smokers show elevated heart disease rates compared to non-smokers, demonstrating the direct cardiotoxic effects of tobacco. Alcohol consumption adds an additional layer of metabolic stress, with heavy drinkers exhibiting higher prevalence. These modifiable risk factors represent the most actionable targets for public health intervention — programs supporting smoking cessation and responsible alcohol consumption can yield measurable reductions in cardiovascular events."
      >
        <ChartCard
          title="Smoking & Alcohol Impact on Heart Disease"
          isLoading={rL}
          error={rE as Error | null}
          height={280}
          className="border-0 shadow-none p-0"
        >
          {riskData && <SmokingAlcoholChart data={riskData} />}
        </ChartCard>
      </StoryScene>

      {/* Scene 5: Physical Activity */}
      <StoryScene
        sceneNumber={5}
        title="Physical Activity Impact"
        narrative="Physical inactivity emerges as one of the most impactful modifiable risk factors in our analysis. Patients classified as physically inactive show markedly higher heart disease prevalence compared to their active counterparts. Regular physical activity improves cardiac output, reduces blood pressure, manages weight, and mitigates metabolic syndrome — all critical protective factors. Workplace wellness programs, urban planning that encourages active transportation, and exercise prescriptions represent evidence-based interventions."
      >
        <ChartCard
          title="Physical Activity vs Heart Disease"
          isLoading={rL}
          error={rE as Error | null}
          height={260}
          className="border-0 shadow-none p-0"
        >
          {riskData && <PhysicalActivityChart data={riskData} />}
        </ChartCard>
      </StoryScene>

      {/* Scene 6: Race Distribution */}
      <StoryScene
        sceneNumber={6}
        title="Race Distribution Analysis"
        narrative="Cardiovascular disease does not affect all racial groups equally. Our data reveals meaningful differences in heart disease prevalence across racial demographics. These disparities likely reflect a complex interplay of genetic predispositions, socioeconomic factors, access to preventive healthcare, cultural dietary patterns, and historical inequities in medical treatment. Culturally sensitive outreach programs, community health workers, and targeted screening initiatives can help address these structural disparities and improve outcomes for underserved populations."
      >
        <ChartCard
          title="Race-wise Heart Disease Distribution"
          isLoading={rcL}
          error={rcE as Error | null}
          height={300}
          className="border-0 shadow-none p-0"
        >
          {raceData && <RaceDistributionChart data={raceData} />}
        </ChartCard>
      </StoryScene>

      {/* Scene 7: Final Insights */}
      <motion.div
        variants={sceneVariants}
        className="bg-gradient-to-br from-primary/[0.06] to-primary/[0.02] rounded-lg border border-primary/20 overflow-hidden"
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
      >
        <div className="flex">
          <div className="w-1 shrink-0 bg-gradient-to-b from-primary to-primary/40" />
          <div className="flex-1 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 shrink-0">
                <span className="text-xs font-bold text-primary font-display">
                  7
                </span>
              </div>
              <h2 className="text-base font-bold font-display text-foreground">
                Final Insights & Recommendations
              </h2>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed mb-6 max-w-2xl">
              Our comprehensive analysis of this heart disease dataset reveals
              clear, actionable patterns. Age, gender, lifestyle factors, and
              comorbid conditions all contribute significantly to cardiovascular
              risk. The following evidence-based recommendations can guide
              healthcare professionals, policymakers, and individuals toward
              better preventive outcomes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recommendations.map((rec) => (
                <div key={rec} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm font-body text-foreground/80 leading-snug">
                    {rec}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-border">
              <p className="text-xs text-muted-foreground font-body italic">
                This analysis was conducted on population health survey data.
                Clinical decisions should always be based on individual patient
                assessments by qualified healthcare professionals.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
