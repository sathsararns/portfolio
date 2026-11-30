import Link from "next/link";
import { projects } from "@/data/projects.data";
import { caseStudies } from "@/data/analyst-portfolio.data";
import { responsiveImage } from "@/utils/images";
import { rememberProjectPosition } from "@/utils/portfolio-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
export default function Portfolio() {
  const featured = projects.find((project) => project.slug === "opsyntra")!;
  const evaluation = featured.details.modelEvaluation!;
  const study = caseStudies.opsyntra;
  const additional = projects.filter((project) => project.slug !== "opsyntra");
  return (
    <section className="section projects-section" id="projects">
      <span className="anchor-alias" id="portfolio" />
      <div className="container">
        <SectionHeading
          title="Selected projects"
          description="Customer analytics, business workflows and supporting application work."
        />
        <article className="featured-case" id="project-opsyntra">
          <div className="featured-case-visual">
            <Link
              href="/projects/opsyntra/"
              onClick={() => rememberProjectPosition("opsyntra")}
              aria-label="View Opsyntra case study"
            >
              <img
                {...responsiveImage(
                  featured.banner,
                  "(min-width: 901px) 580px, 95vw",
                )}
                alt="Opsyntra customer overview dashboard"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p>Opsyntra &middot; Customer analytics workspace</p>
            <div className="featured-case-question">
              <span>THE QUESTION</span>
              <p>
                Which customers are likely to churn, and what do the predictions
                tell us?
              </p>
            </div>
          </div>
          <div className="featured-case-body">
            <p className="project-category">ANALYTICS CASE STUDY / OPSYNTRA</p>
            <h3>Customer churn analysis &amp; monitoring</h3>
            <p className="project-summary">
              {study.summary} The work covers data preparation, model
              comparison, individual and batch predictions, and
              PostgreSQL-backed monitoring.
            </p>
            <ul className="tags">
              {["Python", "SQL", "Pandas", "scikit-learn", "PostgreSQL"].map(
                (tool) => (
                  <li key={tool}>{tool}</li>
                ),
              )}
            </ul>
            <dl className="featured-metrics">
              <div>
                <dt>Customer records</dt>
                <dd>7,043</dd>
              </div>
              {["Churn recall", "Churn precision"].map((label) => {
                const metric = evaluation.metrics.find(
                  (item) => item.label === label,
                )!;
                return (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{metric.value}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="metric-context">
              Saved Random Forest results on 1,409 held-out customers. Full
              evaluation and trade-offs are documented in the case study.
            </p>
            <div className="project-actions">
              <Link
                className="button button-primary"
                href="/projects/opsyntra/"
                onClick={() => rememberProjectPosition("opsyntra")}
              >
                View Case Study
                <Icon name="arrow" />
              </Link>
              <a
                className="text-link"
                href={featured.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
                <Icon name="external" />
              </a>
            </div>
          </div>
        </article>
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
