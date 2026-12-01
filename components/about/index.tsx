import { CV_URL } from "@/data/utils";
import { Icon } from "@/components/ui/icon";
export default function About() {
  return (
    <section className="section about-section" id="about">
      <span className="anchor-alias" id="aboutme" />
      <div className="container about-editorial">
        <div className="about-heading">
          <p className="eyebrow">BACKGROUND</p>
          <h2>About me</h2>
          <p>
            BSc in Physical Science
            <br />
            University of Ruhuna
          </p>
          <a href={CV_URL} download className="text-link">
            <Icon name="download" />
            Download CV
          </a>
        </div>
        <div className="about-narrative">
          <p className="about-opening">
            I am focusing my career on Data Analytics and Business Analysis,
            building on my quantitative education and internship experience.
          </p>
          <p>
            My Physical Science studies at the University of Ruhuna cover Pure
            Mathematics, Applied Mathematics and Computer Science. This
            background informs how I work with data and investigate a problem
            before choosing a solution.
          </p>
          <p>
            As a Business Analyst Intern, I gathered stakeholder and user
            requirements, translated business needs into functional
            documentation, and worked with stakeholders and development teams to
            clarify expected behaviour.
          </p>
          <p>
            My project work covers financial reporting in Power BI, budget
            variance analysis, customer churn analysis and service-booking
            workflows.
            Machine learning and AI application development provide additional
            technical depth.
          </p>
        </div>
      </div>
    </section>
  );
}
