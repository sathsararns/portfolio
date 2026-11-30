import { achievements } from "@/data/achievements.data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
export default function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <div className="container">
        <SectionHeading
          eyebrow="05 / ACHIEVEMENTS"
          title="Recognized for problem-solving."
          description="Highlights from hackathons and coding competitions."
        />
        <div className="achievement-grid">
          {achievements.map((item) => (
            <article className="achievement-card" key={item.id}>
              <div className="achievement-top">
                <span className="icon-tile">
                  <Icon name="award" />
                </span>
                <span className="date-label">{item.year}</span>
              </div>
              <p className="award-label">{item.award}</p>
              <h3>{item.event}</h3>
              <p>{item.organizer}</p>
              {item.description && <p>{item.description}</p>}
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
