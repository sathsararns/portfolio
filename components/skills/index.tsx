import Link from "next/link";
import {
  businessIntelligenceTools,
  coreAnalysisTools,
  predictiveTools,
  supportingTools,
  businessAnalysisSkills,
} from "@/data/analyst-portfolio.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
export default function Skills() {
  const groups = [
    {
      title: "Business intelligence & financial analysis",
      description:
        "Interactive reporting, budget monitoring and financial performance interpretation.",
      items: businessIntelligenceTools,
      evidence: "Applied in the Power BI case study",
      href: "/projects/budget-vs-actual/",
    },
    {
      title: "Data analysis & reporting",
      description:
        "Data preparation, CSV analysis, evaluation and dashboard reporting.",
      items: coreAnalysisTools,
      evidence: "Applied in Opsyntra",
      href: "/projects/opsyntra/",
    },
    {
      title: "Business analysis",
      description: "Responsibilities from my Business Analyst internship.",
      items: businessAnalysisSkills,
      evidence: "See internship experience",
      href: "/#education",
    },
    {
      title: "Predictive & data workflows",
      description:
        "Model comparison, experiment tracking and event-processing workflows.",
      items: predictiveTools,
      evidence: "Applied in Opsyntra",
      href: "/projects/opsyntra/",
    },
  ];
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading
          title="Skills & methods"
          description="The analytical tools and business analysis practices behind my work."
        />
        <div className="analyst-skill-grid">
          {groups.map((group) => (
            <article className="analyst-skill" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="skill-evidence text-link" href={group.href}>
                {group.evidence}
                <Icon name="arrow" />
              </Link>
            </article>
          ))}
        </div>
        <details className="engineering-tools">
          <summary>
            Additional engineering tools
            <Icon name="chevron" />
          </summary>
          <p>
            Used across the supporting application projects and data
            infrastructure.
          </p>
          <ul className="tags">
            {supportingTools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
