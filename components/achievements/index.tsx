import { achievements } from "@/data/achievements.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
export default function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <div className="container">
        <SectionHeading
          title="Achievements"
          description="Results from coding competitions."
        />
        <div className="award-list">
          {achievements.map((item) => (
            <article className="award-row" key={item.id}>
              <p className="award-year">{item.year}</p>
              <div className="award-description">
                <p className="award-position">{item.award}</p>
                <h3>{item.event}</h3>
                <p>{item.organizer}</p>
                {item.description && <p>{item.description}</p>}
              </div>
              {item.achievementUrl && (
                <a
                  className="text-link"
                  href={item.achievementUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View achievement
                  <Icon name="external" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
