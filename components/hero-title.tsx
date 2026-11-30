import Link from "next/link";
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
          <p className="hero-introduction">
            Hi, I&apos;m Sathsara Ranasooriya.
          </p>
          <h1 id="hero-heading">
            Turning data into <span>business insights.</span>
          </h1>
          <p className="hero-role">
            Data Analytics <span>/</span> Business Analysis <span>/</span> AI
            &amp; ML
          </p>
          <p className="hero-description">
            I bring analytical thinking, a business perspective, and hands-on
            engineering to complex problems &mdash; turning information into
            something useful.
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
        <div className="hero-visual">
          <div className="report-panel">
            <div className="report-toolbar">
              <span className="report-app">
                <Icon name="dashboard" />
                ANALYTICS WORKSPACE
              </span>
              <span className="report-badge">PROJECT PREVIEW</span>
            </div>
            <div className="report-heading">
              <div>
                <p>FEATURED CASE STUDY</p>
                <h2>Customer retention, in focus.</h2>
              </div>
              <span className="report-icon">
                <Icon name="chart" />
              </span>
            </div>
            <dl className="report-kpis">
              <div>
                <dt>Customer records</dt>
                <dd>7,043</dd>
              </div>
              <div>
                <dt>Model inputs</dt>
                <dd>19</dd>
              </div>
              <div>
                <dt>Test churn recall</dt>
                <dd>
                  79.68<span>%</span>
                </dd>
              </div>
            </dl>
            <Link
              href="/projects/opsyntra/"
              className="report-image-link"
              aria-label="Explore the Opsyntra analytics case study"
            >
              <img
                {...responsiveImage(
                  "/assets/portfolio/opsyntra/opsyntra-1.png",
                  "(min-width: 1100px) 560px, (min-width: 768px) 700px, 90vw",
                )}
                alt="Actual Opsyntra dashboard showing customer KPIs and tenure-based retention charts"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </Link>
            <div className="report-bottom">
              <div>
                <p className="report-split-label">STRATIFIED DATA SPLIT</p>
                <div
                  className="split-bar"
                  role="img"
                  aria-label="4,225 training, 1,409 validation and 1,409 test customers"
                >
                  <span />
                  <span />
                  <span />
                </div>
                <div className="split-legend">
                  <span>Training</span>
                  <span>Validation</span>
                  <span>Test</span>
                </div>
              </div>
              <Link href="/projects/opsyntra/" className="report-case-link">
                Explore Opsyntra
                <Icon name="arrow" />
              </Link>
            </div>
            <p className="report-note">
              Saved Random Forest test result. Dashboard captures may use a
              different model version.
            </p>
          </div>
          <div className="visual-caption">
            <span className="caption-line" />
            REAL PROJECT. TRACEABLE EVIDENCE.
          </div>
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
