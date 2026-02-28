# Heart Disease Analysis Dashboard

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Heart disease analysis web application with interactive data visualizations
- 10 chart types: Gender vs Heart Disease, Age vs Heart Disease, Diabetic vs Stroke, Smoking & Alcohol Impact, Other Diseases vs Stroke, Race-wise Heart Disease, General Health vs Heart Disease, Physical Activity vs Heart Disease, Age vs BMI vs Diabetic, Stroke among Diabetes+Heart Disease patients
- Interactive dashboard with filters: Age, Gender, Race, Diabetes, Stroke
- KPI highlights: total records, heart disease rate, stroke rate, diabetes rate
- Data story page with narrative scenes walking through insights
- Navigation between Dashboard, Visualizations, and Story sections
- Simulated dataset with realistic distributions across all relevant attributes (Age, Gender, BMI, Smoking, Alcohol, Diabetes, Stroke, Physical Activity, General Health, Race, Heart Disease status)
- Backend canister storing aggregated statistics and dataset summary

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store aggregated heart disease statistics (counts by gender, age group, race, etc.) and expose query APIs
2. Frontend: Multi-page layout with Navigation, Dashboard (KPIs + filters), Charts page (10 visualizations), and Story page
3. Charts rendered with Recharts library using realistic simulated data
4. Filters (age range, gender, race, diabetes, stroke) dynamically update all visible charts
5. Data story page presents each insight scene in a narrative card layout
6. Healthcare-themed professional design
