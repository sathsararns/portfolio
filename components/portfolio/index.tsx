import Link from "next/link";
import { projects } from "@/data/projects.data";
import { caseStudies } from "@/data/analyst-portfolio.data";
import { responsiveImage } from "@/utils/images";
import { rememberProjectPosition } from "@/utils/portfolio-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
export default function Portfolio() {
  const ordered = ["opsyntra", "wedahub", "voya"]
    .map((slug) => projects.find((project) => project.slug === slug)!)
    .filter(Boolean);
  return (
    <section className="section projects-section" id="projects">
      <span className="anchor-alias" id="portfolio" />
      <div className="container">
        <SectionHeading
          eyebrow="02 / SELECTED WORK"
          title="Projects with a business perspective."
          description="A closer look at the problem, the approach, and what the evidence supports."
        >
          <span className="section-aside">
            03 CASE STUDIES
            <Icon name="arrow" />
          </span>
        </SectionHeading>
        <div className="project-grid">
          {ordered.map((project, index) => {
            const study = caseStudies[project.slug];
            return (
              <article
                id={"project-" + project.slug}
                className={
                  "project-card" + (index === 0 ? " project-featured" : "")
                }
                key={project.slug}
              >
                <Link
                  href={"/projects/" + project.slug + "/"}
                  onClick={() => rememberProjectPosition(project.slug)}
                  className="project-image-link"
                  aria-label={"View " + project.title + " case study"}
                >
                  <div className="project-image-label">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>
                      {index === 0
                        ? "FEATURED ANALYTICS PROJECT"
                        : "PROJECT WORKSPACE"}
                    </span>
                    <Icon name="expand" />
                  </div>
                  <img
                    {...responsiveImage(
                      project.images[study.imageIndex]?.src ?? project.banner,
                      "(min-width: 768px) 580px, 95vw",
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
                <div className="project-body">
                  <p className="eyebrow project-category">{study.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{study.summary}</p>
                  <ul className="tags">
                    {study.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                  <dl className="project-evidence">
                    <div>
                      <dt>THE APPROACH</dt>
                      <dd>{study.approach}</dd>
                    </div>
                    <div>
                      <dt>
                        {project.slug === "opsyntra"
                          ? "SAVED TEST RESULT"
                          : "IMPLEMENTED OUTCOME"}
                      </dt>
                      <dd>{study.outcome}</dd>
                    </div>
                  </dl>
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
                    {project.liveUrl && (
                      <a
                        className="text-link"
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live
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
