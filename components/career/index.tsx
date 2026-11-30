import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
export default function Career() {
  return (
    <section className="section education-section" id="education">
      <span className="anchor-alias" id="journey" />
      <div className="container">
        <SectionHeading
          eyebrow="04 / EDUCATION & EXPERIENCE"
          title="A foundation in numbers and business."
          description="Academic learning and practical experience that shape my approach."
        />
        <div className="career-grid">
          <article className="career-card">
            <div className="career-label">
              <Icon name="graduation" />
              <span>EDUCATION</span>
            </div>
            <div className="timeline-entry">
              <span className="timeline-dot" />
              <p className="date-label">Aug 2023 &mdash; Sep 2026</p>
              <h3>Bachelor of Science (BSc) in Physical Science</h3>
              <p className="institution">University of Ruhuna</p>
              <p>
                Main modules: Pure Mathematics, Applied Mathematics, and
                Computer Science.
              </p>
              <ul className="tags">
                <li>Mathematics</li>
                <li>Computer Science</li>
              </ul>
            </div>
          </article>
          <article className="career-card">
            <div className="career-label">
              <Icon name="briefcase" />
              <span>PROFESSIONAL EXPERIENCE</span>
            </div>
            <div className="timeline-entry">
              <span className="timeline-dot" />
              <p className="date-label">Jan 2026 &mdash; Jul 2026</p>
              <h3>Business Analyst Intern</h3>
              <p className="institution">H M R D Cooperate (Pvt) Ltd</p>
              <p>
                A practical business perspective that complements my technical
                and analytical project work.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
