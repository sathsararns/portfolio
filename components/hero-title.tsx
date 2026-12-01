import { EMAIL, GITHUB, LINKEDIN } from "@/data/constants.data";
import { responsiveImage } from "@/utils/images";
import { Icon } from "@/components/ui/icon";
export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-label">Matara, Sri Lanka</p>
          <h1 id="hero-heading">
            Sathsara <span>Ranasooriya</span>
          </h1>
          <p className="hero-lead">Data Analytics &amp; Business Analysis</p>
          <p className="hero-description">
            I use Power BI, Python and SQL to analyse financial performance
            and customer data. My background combines Physical Science and a
            Business Analyst internship, with project work in reporting,
            requirements analysis and supporting machine learning applications.
          </p>
          <div className="button-row">
            <a className="button button-primary" href="#projects">
              View Projects
              <Icon name="arrow" />
            </a>
            <a className="button button-secondary" href="#contact">
              Contact Me
              <Icon name="mail" />
            </a>
          </div>
          <div className="hero-socials">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Icon name="github" />
              GitHub
            </a>
            <a href={"mailto:" + EMAIL}>
              <Icon name="mail" />
              Email
            </a>
          </div>
        </div>
        <div className="hero-portrait">
          <figure className="portrait-stage">
            <div className="portrait-frame">
              <img
                {...responsiveImage(
                  "/my_photo.jpeg",
                  "(min-width: 1100px) 400px, (min-width: 901px) 360px, (min-width: 641px) 380px, 85vw",
                )}
                alt="Sathsara Ranasooriya wearing a suit outdoors"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
