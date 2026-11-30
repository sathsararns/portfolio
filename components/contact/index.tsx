import { ContactComponent } from "./components/contact.component";
import { CONTACT_NUMBER, EMAIL, GITHUB, LINKEDIN } from "@/data/constants.data";
import { CV_URL } from "@/data/utils";
import { Icon } from "@/components/ui/icon";
export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <span className="anchor-alias" id="contactme" />
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">CONTACT</p>
          <h2>Get in touch</h2>
          <p className="contact-intro">
            I am interested in Data Analyst and Business Analyst opportunities.
            For roles or project discussions, you can reach me by email or
            LinkedIn.
          </p>
          <a className="button button-primary" href={"mailto:" + EMAIL}>
            Email Me
            <Icon name="arrow" />
          </a>
          <div className="contact-socials">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              LinkedIn
              <Icon name="external" />
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Icon name="github" />
              GitHub
              <Icon name="external" />
            </a>
          </div>
        </div>
        <div className="contact-details">
          <p className="contact-details-label">Matara, Sri Lanka</p>
          <a className="contact-detail-link" href={"mailto:" + EMAIL}>
            <Icon name="mail" />
            <span>
              <small>Email</small>
              {EMAIL}
            </span>
            <Icon name="arrow" />
          </a>
          <a
            className="contact-detail-link"
            href={"tel:" + CONTACT_NUMBER.replace(/\s/g, "")}
          >
            <Icon name="phone" />
            <span>
              <small>Phone</small>
              {CONTACT_NUMBER}
            </span>
            <Icon name="arrow" />
          </a>
          <a className="contact-detail-link" href={CV_URL} download>
            <Icon name="download" />
            <span>
              <small>Professional profile</small>Download CV
            </span>
            <Icon name="arrow" />
          </a>
          <details className="contact-message">
            <summary>
              Send a message
              <Icon name="chevron" />
            </summary>
            <ContactComponent />
          </details>
        </div>
      </div>
    </section>
  );
}
