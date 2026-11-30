import { SectionHeading } from "@/components/ui/section-heading";
import {
  internshipResponsibilities,
  certifications,
} from "@/data/analyst-portfolio.data";
export default function Career() {
  return (
    <section className="section background-section" id="education">
      <span className="anchor-alias" id="journey" />
      <div className="container">
        <SectionHeading title="Experience & education" />
        <div className="background-timeline">
          <article className="background-entry">
            <div className="background-date">
              Jan 2026 &mdash; Jul 2026<span>Part-time internship</span>
            </div>
            <div className="background-entry-body">
              <h3>Business Analyst Intern</h3>
              <p className="background-organization">
                H M R D Cooperate (Pvt) Ltd
              </p>
              <ul>
                {internshipResponsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
          <article className="background-entry">
            <div className="background-date">
              Aug 2023 &mdash; Sep 2026<span>Undergraduate studies</span>
            </div>
            <div className="background-entry-body">
              <h3>Bachelor of Science (BSc) in Physical Science</h3>
              <p className="background-organization">University of Ruhuna</p>
              <p>Pure Mathematics, Applied Mathematics and Computer Science.</p>
            </div>
          </article>
        </div>
        <div className="certifications-heading">
          <h3>Certifications</h3>
          <p>Additional training in AI and machine learning.</p>
        </div>
        <ul className="certification-list">
          {certifications.map((item) => (
            <li key={item.title}>
              <h4>{item.title}</h4>
              <p>
                {item.provider}
                <span>{item.year}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
