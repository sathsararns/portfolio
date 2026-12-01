import type { CaseStudy } from "./analyst-portfolio.data";
import type { ProjectDetails } from "./project-details.data";

// Figures transcribed from the supplied report and project explanation.
// Monthly observations are approximate; department and annual values are exact.
export const budgetDepartments = [
  { name: "Operations", budget: 870820, actual: 942877.41 },
  { name: "Marketing", budget: 523150, actual: 553720.63 },
  { name: "IT", budget: 519610, actual: 572799.72 },
  { name: "Finance", budget: 311810, actual: 296268.07 },
  { name: "Human Resources", budget: 277040, actual: 264769.22 },
];
export const budgetTotals = budgetDepartments.reduce(
  (total, row) => ({
    budget: total.budget + row.budget,
    actual: total.actual + row.actual,
  }),
  { budget: 0, actual: 0 },
);
export const budgetCategoryVariances = [
  { name: "Salaries", value: "$43.9K" },
  { name: "Software", value: "$24.0K" },
  { name: "Advertising", value: "$19.9K" },
  { name: "Utilities", value: "$18.1K" },
  { name: "Maintenance", value: "$14.4K" },
  { name: "Travel", value: "$3.9K" },
  { name: "Office Supplies", value: "$2.4K" },
  { name: "Training", value: "$1.3K" },
];
export const budgetReportPages = [
  {
    title: "Executive Overview",
    question: "What happened?",
    description:
      "Annual KPIs, monthly budget versus actual, department comparisons and the expense mix give management an overall view of spending.",
  },
  {
    title: "Budget Variance Analysis",
    question: "Where did it happen?",
    description:
      "Department and category variances, a monthly trend and a conditionally formatted matrix distinguish overspending from savings.",
  },
  {
    title: "Financial Trend & YTD Analysis",
    question: "When did it happen?",
    description:
      "Cumulative spending, quarterly comparisons and a 100% utilization reference show how financial pressure develops over the year.",
  },
];
export const budgetMeasures = [
  {
    name: "Total Budget",
    formula: "Total Budget = SUM(FactBudget[BudgetAmount])",
    purpose: "Planned expenditure in the current filter context.",
  },
  {
    name: "Total Actual",
    formula: "Total Actual = SUM(FactActual[ActualAmount])",
    purpose: "Recorded expenditure in the current filter context.",
  },
  {
    name: "Budget Variance",
    formula: "Budget Variance = [Total Actual] - [Total Budget]",
    purpose: "Positive means over budget; negative means under budget.",
  },
  {
    name: "Variance %",
    formula: "Variance % = DIVIDE([Budget Variance], [Total Budget], 0)",
    purpose: "Variance relative to the allocated budget.",
  },
  {
    name: "Budget Utilization %",
    formula: "Budget Utilization % = DIVIDE([Total Actual], [Total Budget], 0)",
    purpose: "The share of budget used; above 100% indicates overspending.",
  },
  {
    name: "YTD Budget",
    formula: "YTD Budget = TOTALYTD([Total Budget], DimDate[Date])",
    purpose: "Cumulative planned expenditure from the start of the year.",
  },
  {
    name: "YTD Actual",
    formula: "YTD Actual = TOTALYTD([Total Actual], DimDate[Date])",
    purpose: "Cumulative actual expenditure from the start of the year.",
  },
  {
    name: "YTD Variance",
    formula: "YTD Variance = [YTD Actual] - [YTD Budget]",
    purpose: "Cumulative over- or underspending at the selected date.",
  },
];
export const budgetStudy: CaseStudy = {
  kind: "analytics",
  category: "Financial analytics / Power BI",
  context: "Independent portfolio project",
  contribution:
    "Prepared the Excel data in Power Query, built the shared-dimension data model, authored the DAX measures and designed three interactive report pages with financial findings and proposed management actions.",
  headline: "Budget monitoring, variance analysis and financial trends",
  summary:
    "A three-page Power BI report comparing 2025 budgets with actual expenses across five departments and eight expense categories. The analysis identifies where and when spending exceeded the plan.",
  imageIndex: 0,
  tools: [
    "Power BI",
    "Power Query",
    "DAX",
    "Excel data source",
    "Data modeling",
  ],
  approach:
    "Prepare the data, connect budget and actuals through shared dimensions, and use DAX to investigate annual, monthly, quarterly and year-to-date performance.",
  outcome:
    "The analysed scenario exceeded its annual budget by $128,005.05, a 5.12% unfavorable variance. Budget utilization reached 105.12%.",
  problem:
    "Management needs to know whether expenses are within budget, which departments and categories need attention, and when financial pressure increases. Reviewing separate Excel records makes these comparisons difficult. This independent portfolio project uses a sample business scenario to turn those records into a consistent, filterable financial report.",
  dataset:
    "The supplied Excel dataset covers January to December 2025, five departments and eight expense categories: Salaries, Software, Advertising, Utilities, Maintenance, Travel, Office Supplies and Training. Budget and actual expenditure are stored separately and compared through shared department, category and date dimensions. This is portfolio analysis rather than a reported client engagement.",
  datasetFacts: [
    { label: "Financial year", value: "2025 / 12 months" },
    { label: "Departments", value: "5" },
    { label: "Expense categories", value: "8" },
    { label: "Data model", value: "2 fact / 3 dimension tables" },
  ],
  findings: [
    {
      title: "Annual spending exceeded the plan",
      description:
        "Actual expenses of $2,630,435.05 exceeded the $2,502,430.00 budget by $128,005.05. The resulting 5.12% unfavorable variance corresponds to 105.12% budget utilization.",
    },
    {
      title: "Operations leads in dollars; IT leads in percentage",
      description:
        "Operations recorded the largest monetary overspend at $72,057.41 (8.27%). IT exceeded its budget by $53,189.72, the highest relative variance at 10.24%. Marketing was also over budget; Finance and Human Resources remained below their annual budgets.",
    },
    {
      title: "Salaries are the largest cost and variance category",
      description:
        "Salaries represent approximately 58.7% of actual expenditure and about $43.9K of unfavorable variance. Software (about $24.0K) and Advertising (about $19.9K) follow. Category values are rounded report readings.",
    },
    {
      title: "July stands out in the monthly analysis",
      description:
        "All 12 months and all four quarters exceeded their overall budgets. July had the highest monthly overspending at approximately $20K and utilization near 109%; January had the lowest variance. Q3 had the highest actual quarterly expenditure.",
    },
    {
      title: "Year-to-date analysis exposes the accumulating gap",
      description:
        "By July, cumulative actual expenses were $1,501,420.90 against a $1,437,990.00 budget: a $63,430.90 unfavorable YTD variance. The report shows what, where and when; it does not establish the causes of overspending.",
    },
  ],
  recommendations: [
    "Introduce monthly variance reviews and early warning indicators, using the 5.12% annual overspend as a starting point for reviewing budget assumptions.",
    "Investigate Operations' major expense drivers and review IT subscriptions, software spending and budget assumptions. These are investigation priorities, not established root causes.",
    "Review payroll, overtime, staffing and salary adjustments to understand the salary variance; the dashboard alone cannot identify which factor caused it.",
    "Examine July transactions and the higher-spending Q3 period before making changes to future allocations.",
    "Compare Finance and HR spending practices with other departments, while checking whether underspending reflects efficiency, delayed activity or unmet plans.",
  ],
  galleryLabels: budgetReportPages.map((page) => page.title),
};
export const budgetDetails: ProjectDetails = {
  introduction:
    "A financial analytics and business intelligence project that compares planned budgets with actual expenditure and supports cost-control decisions through Power BI.",
  overview: [
    "The report moves from an executive overview to department and category variance analysis, then to monthly, quarterly and year-to-date trends. Month, department and category slicers let users explore both budget and actual expenditure consistently.",
    "The business questions are whether the annual budget has been exceeded, which departments and expense categories contribute most, which periods require attention, and which departments remain within budget.",
    "The project demonstrates Power Query preparation, DAX financial measures, shared-dimension data modeling, time intelligence, conditional formatting and communicating management recommendations. Proposed actions have not been measured as realised business savings.",
  ],
  features: budgetReportPages.map((page) => ({
    title: page.title,
    description: page.description,
  })),
  workflow: [
    "Import the Excel financial records into Power BI. In Power Query, review headers, data types, missing values, errors, record identifiers and date formats before analysis.",
    "Build a fact constellation with FactBudget and FactActual sharing DimDepartment, DimCategory and DimDate. Six one-to-many relationships use single-direction filtering from dimensions to facts.",
    "Create a dedicated DAX date table and measures for total budget, total actual, variance, variance percentage, utilization and cumulative year-to-date performance.",
    "Design three report pages, use shared date, department and category slicers, add a 100% utilization reference and conditionally format favorable and unfavorable variances.",
    "Compare the annual totals, department differences and spending trends. Translate findings into investigation priorities while distinguishing observed results from possible explanations.",
  ],
  technologies: [
    "Power BI Desktop",
    "Power Query",
    "DAX",
    "Excel data source",
    "Fact constellation modeling",
    "Time intelligence",
    "Conditional formatting",
  ],
  implementationNotes: [
    "This is an independent portfolio project based on a sample business scenario, not a claim of financial impact for an employer or client.",
    "Annual and departmental amounts are transcribed from the supplied report matrix. Monthly observations and expense-category values are approximate where the screenshots display rounded numbers.",
    "Positive Actual minus Budget variance is unfavorable; negative variance is favorable. Zero represents on budget. Rounded category labels should not be treated as exact annual reconciliation figures.",
    "The portfolio displays screenshots of the implemented Power BI report. Slicers shown inside those images are not interactive web controls.",
    "The dashboard does not independently prove why spending exceeded the plan. Additional transaction details and business context are needed to establish causes or evaluate proposed savings.",
  ],
};
