import { EMAIL, GITHUB, LINKEDIN } from "@/data/constants.data";
import { responsiveImage } from "@/utils/images";
import { Icon } from "@/components/ui/icon";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-label">
            <span />
            DATA. CONTEXT. CLARITY.
          </p>
          <p className="hero-introduction">Hello, I&apos;m</p>
          <h1 id="hero-heading">
            Sathsara <span>Ranasooriya</span>
          </h1>
          <p className="hero-title">Data Analytics &amp; Business Analysis</p>
          <p className="hero-role">
            Supported by a background in AI/ML engineering.
          </p>
          <p className="hero-description">
            I turn data into clear insights and connect business needs with
            practical solutions. My work combines analytical thinking, business
            understanding, and hands-on technical experience.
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
            <span>Find me on</span>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Icon name="github" />
              GitHub
            </a>
            <a href={"mailto:" + EMAIL} aria-label="Email Sathsara">
              <Icon name="mail" />
            </a>
          </div>
        </div>
        <div className="hero-portrait">
          <figure className="portrait-stage">
            <div className="portrait-frame">
              <img
                {...responsiveImage(
                  "/my_photo.jpeg",
                  "(min-width: 1100px) 440px, (min-width: 901px) 380px, (min-width: 641px) 400px, 85vw",
                )}
                alt="Sathsara Ranasooriya wearing a suit outdoors"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <span className="portrait-chart" aria-hidden="true">
              <Icon name="chart" />
            </span>
            <figcaption className="portrait-note">
              <span className="icon-tile">
                <Icon name="workflow" />
              </span>
              <span>
                A BUSINESS-MINDED APPROACH
                <strong>Analysis into insight.</strong>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="container hero-foundation">
        <p>
          From business context
          <br />
          <strong>to analytical execution.</strong>
        </p>
        <span>
          <Icon name="search" />
          Explore the problem
        </span>
        <span>
          <Icon name="database" />
          Understand the data
        </span>
        <span>
          <Icon name="chart" />
          Communicate the insight
        </span>
      </div>
    </section>
  );
}
