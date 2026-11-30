import { responsiveImage } from "@/utils/images";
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
          title="A technical foundation. A business perspective."
        />
        <div className="about-grid">
          <div className="profile-card">
            <img
              {...responsiveImage(
                "/my_photo.jpeg",
                "(min-width: 768px) 280px, 70vw",
              )}
              loading="lazy"
              decoding="async"
              alt="Sathsara Ranasooriya"
            />
            <div>
              <h3>Sathsara Ranasooriya</h3>
              <p>Data Analytics &amp; Business Analysis</p>
              <span>AI/ML engineering background</span>
              <span>Business Analyst internship experience</span>
            </div>
            <a href={CV_URL} download className="button button-secondary">
              <Icon name="download" />
              Download CV
            </a>
          </div>
          <div className="about-copy">
            <p className="about-lead">
              I connect the technical details with the bigger business picture.
            </p>
            <p>
              My academic background in Physical Science and my Business Analyst
              internship inform how I approach problems: understand the context,
              work carefully with the data, and make the outcome clear.
            </p>
            <p>
              My supporting AI/ML engineering work includes machine learning
              pipelines, RAG applications, and agentic workflows. I combine
              Python, data engineering, and full-stack development to create
              intelligent search, AI assistants, and predictive analytics.
            </p>
            <div className="strength-grid">
              {strengths.map((item) => (
                <article className="strength-card" key={item.title}>
                  <span className="icon-tile">
                    <Icon name={item.icon} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
