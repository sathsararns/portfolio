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
          <p className="eyebrow">06 / LET&apos;S CONNECT</p>
          <h2>
            Good conversations.
            <br />
            Better possibilities.
          </h2>
          <p className="contact-intro">
            Have an analytical role, a business challenge, or a project in mind?
            I&apos;d welcome the conversation.
          </p>
          <a className="button button-primary" href={"mailto:" + EMAIL}>
            Let&apos;s Connect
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
          <p className="contact-details-label">REACH OUT DIRECTLY</p>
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
              Prefer to leave a message?
              <Icon name="chevron" />
            </summary>
            <ContactComponent />
          </details>
        </div>
      </div>
    </section>
  );
}
