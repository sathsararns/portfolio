import Link from "next/link";
import { projects } from "@/data/projects.data";
import { caseStudies } from "@/data/analyst-portfolio.data";
import { responsiveImage } from "@/utils/images";
import { rememberProjectPosition } from "@/utils/portfolio-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";

const featuredStudies = [
  {
    slug: "budget-vs-actual",
    question:
      "Where is the business overspending, and which costs need closer attention?",
    metrics: [
      { label: "Annual overspend", value: "$128.01K" },
      { label: "Over budget", value: "5.12%" },
      { label: "Report pages", value: "3" },
    ],
    note: "2025 portfolio analysis. Figures describe the supplied financial scenario, not savings achieved for a client.",
  },
  {
    slug: "opsyntra",
    question:
      "Which customers are likely to churn, and what do the predictions tell us?",
    metrics: [
      { label: "Customer records", value: "7,043" },
      { label: "Churn recall", value: "79.68%" },
      { label: "Churn precision", value: "50.85%" },
    ],
    note: "Saved Random Forest results on 1,409 held-out customers. Full evaluation and trade-offs are documented in the case study.",
  },
];
export default function Portfolio() {
  const additional = projects.filter(
    (project) => caseStudies[project.slug].kind !== "analytics",
  );
  return (
    <section className="section projects-section" id="projects">
      <span className="anchor-alias" id="portfolio" />
      <div className="container">
        <SectionHeading
          title="Selected projects"
          description="Financial performance reporting, customer analytics and business-focused application work."
        />
        <div className="featured-studies">
          {featuredStudies.map((featured) => {
            const project = projects.find(
              (item) => item.slug === featured.slug,
            )!;
            const study = caseStudies[project.slug];
            return (
              <article
                className="featured-case"
                id={"project-" + project.slug}
                key={project.slug}
              >
                <div className="featured-case-visual">
                  <Link
                    href={"/projects/" + project.slug + "/"}
                    onClick={() => rememberProjectPosition(project.slug)}
                    aria-label={"View " + project.title + " case study"}
                  >
                    <img
                      {...responsiveImage(
                        project.images[study.imageIndex].src,
                        "(min-width: 901px) 580px, 95vw",
                      )}
                      alt={
                        project.title +
                        " - " +
                        study.galleryLabels[study.imageIndex]
                      }
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <p>
                    {study.category} &middot; {study.context}
                  </p>
                  <div className="featured-case-question">
                    <span>THE BUSINESS QUESTION</span>
                    <p>{featured.question}</p>
                  </div>
                </div>
                <div className="featured-case-body">
                  <p className="project-category">{study.category}</p>
                  <h3>
                    {project.title === "Opsyntra"
                      ? "Customer churn analysis & monitoring"
                      : project.title}
                  </h3>
                  <p className="project-summary">{study.summary}</p>
                  <ul className="tags">
                    {study.tools.slice(0, 5).map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                  <dl className="featured-metrics">
                    {featured.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt>{metric.label}</dt>
                        <dd>{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="metric-context">{featured.note}</p>
                  <div className="project-actions">
                    <Link
                      className="button button-primary"
                      href={"/projects/" + project.slug + "/"}
                      onClick={() => rememberProjectPosition(project.slug)}
                    >
                      View Case Study
                      <Icon name="arrow" />
                    </Link>
                    {project.githubUrl && (
                      <a
                        className="text-link"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub
                        <Icon name="external" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <div className="supporting-heading">
          <h3>Supporting project work</h3>
          <p>
            Applications that demonstrate requirements handling, workflow design
            and technical delivery.
          </p>
        </div>
        <div className="supporting-projects">
          {additional.map((project) => {
            const item = caseStudies[project.slug];
            return (
              <article
                className="supporting-project"
                id={"project-" + project.slug}
                key={project.slug}
              >
                <Link
                  className="supporting-image"
                  href={"/projects/" + project.slug + "/"}
                  onClick={() => rememberProjectPosition(project.slug)}
                  aria-label={"View " + project.title + " project"}
                >
                  <img
                    {...responsiveImage(
                      project.images[item.imageIndex]?.src ?? project.banner,
                      "(min-width: 768px) 560px, 95vw",
                    )}
                    alt={project.title + " application screenshot"}
                    loading="lazy"
                    decoding="async"
                  />
                </Link>
                <div className="supporting-project-body">
                  <p className="project-category">
                    {item.category}
                    {project.slug === "wedahub" ? " / Team project" : ""}
                  </p>
                  <h4>{project.title}</h4>
                  <p>{item.summary}</p>
                  <ul className="tags">
                    {item.tools.slice(0, 4).map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                  <div className="project-actions">
                    <Link
                      className="text-link"
                      href={"/projects/" + project.slug + "/"}
                      onClick={() => rememberProjectPosition(project.slug)}
                    >
                      View Project
                      <Icon name="arrow" />
                    </Link>
                    {project.githubUrl && (
                      <a
                        className="text-link project-github"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub
                        <Icon name="external" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
