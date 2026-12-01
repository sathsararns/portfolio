import {
  budgetDepartments,
  budgetTotals,
  budgetMeasures,
  budgetReportPages,
  budgetCategoryVariances,
} from "@/data/budget-analysis.data";
import { Icon } from "@/components/ui/icon";

const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
export function BudgetModel() {
  return (
    <div className="budget-model">
      <h3>One consistent view of budget and actuals</h3>
      <p>
        Three shared dimensions filter both fact tables through six one-to-many,
        single-direction relationships.
      </p>
      <div className="model-dimensions">
        {["DimDepartment", "DimCategory", "DimDate"].map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="model-facts">
        <div>
          <strong>FactBudget</strong>
          <span>Planned expense amounts</span>
        </div>
        <div>
          <strong>FactActual</strong>
          <span>Recorded expense amounts</span>
        </div>
      </div>
    </div>
  );
}
export function BudgetDax() {
  return (
    <details className="disclosure">
      <summary>
        Financial measures in DAX
        <Icon name="chevron" />
      </summary>
      <div className="dax-measures">
        {budgetMeasures.map((measure) => (
          <div key={measure.name}>
            <h3>{measure.name}</h3>
            <pre>
              <code>{measure.formula}</code>
            </pre>
            <p>{measure.purpose}</p>
          </div>
        ))}
      </div>
    </details>
  );
}
export function BudgetPages() {
  return (
    <>
      <p className="report-note">
        Actual Power BI report screenshots. Open a page to inspect the full
        report image; the slicers are interactive in Power BI, not in this
        screenshot gallery.
      </p>
      <div className="report-page-list">
        {budgetReportPages.map((page, index) => (
          <div key={page.title}>
            <span>
              PAGE {String(index + 1).padStart(2, "0")} / {page.question}
            </span>
            <h3>{page.title}</h3>
            <p>{page.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}
export function BudgetResults() {
  const rows = [...budgetDepartments, { name: "Total", ...budgetTotals }];
  return (
    <div className="budget-results">
      <h3>Department performance</h3>
      <p id="budget-table-note">
        2025 report matrix, USD. Positive variance = over budget; negative
        variance = under budget. Percentages rounded to two decimals.
      </p>
      <div
        className="financial-table-scroll"
        role="region"
        aria-label="Department budget variance table; scroll horizontally on smaller screens"
        tabIndex={0}
      >
        <table className="financial-table" aria-describedby="budget-table-note">
          <caption>
            Budget, actual expenditure and variance by department
          </caption>
          <thead>
            <tr>
              <th scope="col">Department</th>
              <th scope="col">Budget</th>
              <th scope="col">Actual</th>
              <th scope="col">Variance</th>
              <th scope="col">Variance %</th>
              <th scope="col">Position</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const variance = row.actual - row.budget;
              return (
                <tr
                  key={row.name}
                  className={
                    row.name === "Total" ? "financial-total" : undefined
                  }
                >
                  <th scope="row">{row.name}</th>
                  <td>{money(row.budget)}</td>
                  <td>{money(row.actual)}</td>
                  <td>{money(variance)}</td>
                  <td>{((variance / row.budget) * 100).toFixed(2)}%</td>
                  <td>
                    {variance > 0
                      ? "Over budget"
                      : variance < 0
                        ? "Under budget"
                        : "On budget"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="metric-context">
        Finance and HR are below their annual allocations. This alone does not
        establish greater efficiency or explain spending differences.
      </p>
      <details className="disclosure">
        <summary>
          Expense category variances
          <Icon name="chevron" />
        </summary>
        <div className="disclosure-body">
          <p>
            Approximate unfavorable variances read from the report. Rounded
            category figures do not reconcile exactly to the annual total.
          </p>
          <dl className="dataset-facts">
            {budgetCategoryVariances.map((category) => (
              <div key={category.name}>
                <dt>{category.name}</dt>
                <dd>{category.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </details>
    </div>
  );
}
