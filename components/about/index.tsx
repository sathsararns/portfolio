import { CV_URL } from "@/data/utils";
import { strengths } from "@/data/analyst-portfolio.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";

export default function About() {
  return (
    <section className="section about-section" id="about">
      <span className="anchor-alias" id="aboutme" />
      <div className="container">
        <SectionHeading
          eyebrow="01 / ABOUT ME"
          title="Connecting data with business decisions."
        />
        <div className="about-overview">
          <div className="about-summary">
            <p className="about-focus">
              Data Analytics &amp; Business Analysis
            </p>
            <p>
              My professional focus is understanding business questions,
              examining data, and communicating evidence that supports informed
              decisions. I approach each project with attention to the context,
              the quality of the inputs, and the limitations of the results.
            </p>
            <p>
              My background in Physical Science and experience as a Business
              Analyst Intern bring together quantitative reasoning and a
              practical business perspective.
            </p>
            <p>
              AI/ML engineering supports this work through predictive analytics,
              machine learning pipelines, RAG applications, and agentic
              workflows. I combine Python, data engineering, and full-stack
              development to build usable analytical applications.
            </p>
            <div className="about-actions">
              <a href={CV_URL} download className="button button-primary">
                <Icon name="download" />
                Download CV
              </a>
              <a href="#projects" className="text-link">
                Explore my projects
                <Icon name="arrow" />
              </a>
            </div>
          </div>
          <aside
            className="about-background"
            aria-label="Professional background"
          >
            <h3>Background &amp; perspective</h3>
            <div className="about-facts">
              <div>
                <span className="icon-tile">
                  <Icon name="graduation" />
                </span>
                <dl>
                  <dt>Academic foundation</dt>
                  <dd>
                    BSc in Physical Science<span>University of Ruhuna</span>
                  </dd>
                </dl>
              </div>
              <div>
                <span className="icon-tile">
                  <Icon name="briefcase" />
                </span>
                <dl>
                  <dt>Business experience</dt>
                  <dd>
                    Business Analyst Intern
                    <span>H M R D Cooperate (Pvt) Ltd</span>
                  </dd>
                </dl>
              </div>
              <div>
                <span className="icon-tile">
                  <Icon name="workflow" />
                </span>
                <dl>
                  <dt>Supporting expertise</dt>
                  <dd>
                    AI/ML engineering
                    <span>
                      Predictive analytics, RAG &amp; agentic workflows
                    </span>
                  </dd>
                </dl>
              </div>
            </div>
          </aside>
        </div>
        <div className="about-capabilities" aria-label="Professional strengths">
          {strengths.map((item) => (
            <article className="about-capability" key={item.title}>
              <span className="icon-tile">
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
