import Link from "next/link";
import { EMAIL, GITHUB, LINKEDIN } from "@/data/constants.data";
import { Icon } from "@/components/ui/icon";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-shell">
        <div>
          <Link href="/" className="footer-name">
            Sathsara Ranasooriya<span>.</span>
          </Link>
          <p>Thoughtful analysis. Clearer decisions.</p>
        </div>
        <div className="footer-right">
          <div className="social-links">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Icon name="linkedin" />
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Icon name="github" />
            </a>
            <a href={"mailto:" + EMAIL} aria-label="Email">
              <Icon name="mail" />
            </a>
            <a href="#top" className="back-top" aria-label="Back to top">
              <Icon name="up" />
            </a>
          </div>
          <p>
            &copy; {new Date().getFullYear()} Sathsara Ranasooriya. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
