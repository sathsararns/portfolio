import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Seo from "@/components/seo.component";
import { projectMetadata, projectStructuredData } from "@/utils/seo";
import { Project, projects } from "@/data/projects.data";
import { caseStudies } from "@/data/analyst-portfolio.data";
import { ImageGallery } from "@/components/ui/image-gallery";
import {
  BudgetModel,
  BudgetDax,
  BudgetPages,
  BudgetResults,
} from "@/components/ui/budget-evidence";
import { Icon } from "@/components/ui/icon";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: projects.map((project) => ({ params: { slug: project.slug } })),
  fallback: false,
});
export const getStaticProps: GetStaticProps<{ project: Project }> = async ({
  params,
}) => {
  const project = projects.find((item) => item.slug === params?.slug);
  return project ? { props: { project } } : { notFound: true };
};
export default function ProjectPage({ project }: { project: Project }) {
  const study = caseStudies[project.slug];
  const details = project.details;
  const metadata = projectMetadata(project);
  const analytical = study.kind === "analytics";
  const financial = project.slug === "budget-vs-actual";
  const sections = [
    {
      id: "problem",
      label: analytical ? "Business question" : "Project scope",
    },
    { id: "dataset", label: analytical ? "Dataset" : "Data & inputs" },
    { id: "tools", label: "Tools" },
    {
      id: "methodology",
      label: analytical ? "Analytical approach" : "Application workflow",
    },
    { id: "dashboard", label: analytical ? "Dashboard" : "Screenshots" },
    {
      id: "findings",
      label: analytical
        ? "Results & interpretation"
        : "Behaviour & limitations",
    },
    {
      id: "recommendations",
      label: financial ? "Business recommendations" : "Next steps",
    },
  ];
  const next =
    projects[
      (projects.findIndex((item) => item.slug === project.slug) + 1) %
        projects.length
    ];
  return (
    <main id="main-content" className="case-page">
      <Seo
        {...metadata}
        route={"projects/" + project.slug}
        image={"/social/" + project.slug + ".png"}
        imageAlt={project.title + " case study by Sathsara Ranasooriya"}
        structuredData={projectStructuredData(project)}
      />
      <div className="case-hero">
        <div className="container">
          <Link
            href={"/#project-" + project.slug}
            scroll={false}
            className="text-link case-back"
          >
            <Icon name="left" />
            Back to portfolio
          </Link>
          <p className="eyebrow">
            {study.category} / {study.context}
          </p>
          <h1>
            {project.title}
            <span>{study.headline}</span>
          </h1>
          <p className="case-intro">{study.summary}</p>
          <div className="button-row">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
              >
                <Icon name="github" />
                View on GitHub
                <Icon name="external" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
              >
                Live project
                <Icon name="external" />
              </a>
            )}
            <a href="#dashboard" className="button button-secondary">
              <Icon name="dashboard" />
              View Screenshots
            </a>
          </div>
        </div>
      </div>
      <div className="container case-layout">
        <aside className="case-sidebar">
          <nav aria-label="Case study sections">
            <p className="sidebar-label">CONTENTS</p>
            {sections.map((section) => (
              <a href={"#" + section.id} key={section.id}>
                {section.label}
              </a>
            ))}
          </nav>
        </aside>
        <div className="case-content">
          <section className="case-section" id="problem">
            <h2>{analytical ? "Business question" : "Project scope"}</h2>
            <p className="case-lead">{study.problem}</p>
            <div className="case-contribution">
              <h3>My contribution</h3>
              <p>{study.contribution}</p>
            </div>
            <div className="case-callout">
              <Icon name="check" />
              <div>
                <h3>
                  {financial
                    ? "Financial result"
                    : analytical
                      ? "Evaluation summary"
                      : "Implemented scope"}
                </h3>
                <p>{study.outcome}</p>
              </div>
            </div>
            <details className="disclosure">
              <summary>
                Project overview
                <Icon name="chevron" />
              </summary>
              <div className="prose">
                <p>{details.introduction}</p>
                <p>{project.description}</p>
                {details.overview.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </details>
          </section>
          <section className="case-section" id="dataset">
            <h2>{analytical ? "Dataset" : "Data & inputs"}</h2>
            <p>{study.dataset}</p>
            <dl className="dataset-facts">
              {study.datasetFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            {financial && <BudgetModel />}
          </section>
          <section className="case-section" id="tools">
            <h2>Tools &amp; Technologies</h2>
            <ul className="tags case-tools">
              {study.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
            <details className="disclosure">
              <summary>
                Full technology stack
                <Icon name="chevron" />
              </summary>
              <div className="disclosure-body">
                <ul className="tags case-tools">
                  {details.technologies?.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </div>
            </details>
          </section>
          <section className="case-section" id="methodology">
            <h2>
              {analytical ? "Analytical approach" : "Application workflow"}
            </h2>
            <p>{study.approach}</p>
            <ol className="method-list">
              {details.workflow.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            {financial && <BudgetDax />}
            {details.aiWorkflow && (
              <details className="disclosure">
                <summary>
                  AI workflow &amp; validation
                  <Icon name="chevron" />
                </summary>
                <div className="disclosure-body">
                  <ol className="method-list">
                    {details.aiWorkflow.steps.map((step, index) => (
                      <li key={step.title}>
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        <div>
                          <h3>{step.title}</h3>
                          <p>{step.description}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <div className="evidence-notes">
                    {details.aiWorkflow.notes.map((note) => (
                      <p key={note}>{note}</p>
                    ))}
                  </div>
                </div>
              </details>
            )}
            <details className="disclosure">
              <summary>
                Implemented features
                <Icon name="chevron" />
              </summary>
              <dl className="feature-grid">
                {details.features.map((feature) => (
                  <div key={feature.title}>
                    <dt>{feature.title}</dt>
                    <dd>{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </details>
            {details.architecture && (
              <details className="disclosure">
                <summary>
                  System architecture
                  <Icon name="chevron" />
                </summary>
                <div className="disclosure-body">
                  <p>{details.architecture.description}</p>
                  <figure className="architecture-figure">
                    <div
                      className="architecture-canvas"
                      tabIndex={0}
                      role="region"
                      aria-label="Scrollable system architecture diagram"
                    >
                      <img
                        src={details.architecture.diagram}
                        alt={
                          details.architecture.alt ??
                          project.title +
                            " system architecture showing the frontend, backend, database and AI service integrations"
                        }
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption>{details.architecture.caption}</figcaption>
                    <a
                      href={details.architecture.diagram}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Open full diagram
                      <Icon name="external" />
                    </a>
                  </figure>
                </div>
              </details>
            )}
          </section>
          <section className="case-section" id="dashboard">
            <h2>{analytical ? "Dashboard & screenshots" : "Screenshots"}</h2>
            {financial ? (
              <BudgetPages />
            ) : (
              <p>
                Explore the implemented application. Select any screenshot for a
                closer look.
              </p>
            )}
            <ImageGallery
              key={project.slug}
              images={project.images}
              labels={study.galleryLabels}
              title={project.title}
            />
          </section>
          <section className="case-section" id="findings">
            <h2>
              {analytical
                ? "Results & interpretation"
                : "Behaviour & limitations"}
            </h2>
            <div className="finding-list">
              {study.findings.map((finding, index) => (
                <article key={finding.title}>
                  <span className="finding-number">0{index + 1}</span>
                  <div>
                    <h3>{finding.title}</h3>
                    <p>{finding.description}</p>
                  </div>
                </article>
              ))}
            </div>
            {financial && <BudgetResults />}
            {details.modelEvaluation && (
              <div className="evaluation-panel">
                <h3>Saved model evaluation</h3>
                <p>{details.modelEvaluation.description}</p>
                <dl className="evaluation-metrics">
                  {details.modelEvaluation.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="evidence-notes">
                  {details.modelEvaluation.notes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                </div>
              </div>
            )}
          </section>
          <section className="case-section" id="recommendations">
            <h2>{financial ? "Business recommendations" : "Next steps"}</h2>
            <p className="recommendation-context">
              {financial
                ? "Proposed management actions based on the findings. These have not been implemented or measured as achieved savings."
                : "Suggested next steps based on the documented scope and limitations of this project."}
            </p>
            <ol className="recommendation-list">
              {study.recommendations.map((item) => (
                <li key={item}>
                  <Icon name="arrow" />
                  <p>{item}</p>
                </li>
              ))}
            </ol>
            {details.implementationNotes && (
              <details className="disclosure">
                <summary>
                  Implementation notes &amp; limitations
                  <Icon name="chevron" />
                </summary>
                <ul className="notes-list">
                  {details.implementationNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </details>
            )}
          </section>
        </div>
      </div>
      <div className="container">
        <div className="case-next">
          <div>
            <p className="eyebrow">CONTINUE EXPLORING</p>
            <h2>Other projects</h2>
          </div>
          <Link
            className="button button-primary"
            href={"/projects/" + next.slug + "/"}
          >
            {next.title}
            <Icon name="arrow" />
          </Link>
        </div>
        <div className="case-contact">
          <p>For project questions or analyst opportunities, get in touch.</p>
          <Link href="/#contact" className="text-link">
            Contact Me
            <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </main>
  );
}
