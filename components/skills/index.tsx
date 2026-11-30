import { skillGroups } from "@/data/analyst-portfolio.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
import { assetPath } from "@/utils/asset-path";
export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="03 / SKILLS & TOOLS"
          title="The toolkit behind the thinking."
          description="Tools used across my analysis, data engineering, and application projects."
        />
        <div className="featured-tools" aria-label="Selected project tools">
          {[
            ["Python", "python"],
            ["Pandas", "pandas"],
            ["PostgreSQL", "postgresql"],
            ["React", "react"],
            ["Apache Kafka", "apachekafka"],
          ].map(([label, icon]) => (
            <span key={icon}>
              <img
                src={assetPath("/icons/tools/" + icon + ".svg")}
                alt=""
                width={24}
                height={24}
                loading="lazy"
                decoding="async"
              />
              {label}
            </span>
          ))}
        </div>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-top">
                <span className="icon-tile">
                  <Icon name={group.icon} />
                </span>
                <span className="card-index">0{index + 1}</span>
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul className="tags">
                {group.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="skills-note">
          <Icon name="workflow" />
          <p>
            <strong>Business context comes first.</strong> The tool is selected
            to fit the problem, the data, and the decision it needs to support.
          </p>
        </div>
      </div>
    </section>
  );
}
