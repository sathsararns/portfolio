import { useEffect } from "react";
import Seo from "@/components/seo.component";
import { homeStructuredData, site } from "@/utils/seo";
import { projects } from "@/data/projects.data";
import { Hero } from "@/components/hero-title";
import About from "@/components/about";
import Skills from "@/components/skills";
import Achievements from "@/components/achievements";
import Career from "@/components/career";
import Portfolio from "@/components/portfolio";
import Contact from "@/components/contact";
import { getProjectPosition } from "@/utils/portfolio-scroll";
export default function Home() {
  useEffect(() => {
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      const id = window.location.hash.slice(1);
      if (!id) return;
      const node = document.getElementById(id);
      const saved = id.startsWith("project-")
        ? getProjectPosition(id.slice(8))
        : null;
      requestAnimationFrame(() => {
        if (!cancelled) {
          if (saved !== null)
            window.scrollTo({
              top: saved,
              behavior: "instant" as ScrollBehavior,
            });
          else node?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
        }
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return (
    <main id="main-content">
      <Seo
        title={site.title}
        description={site.description}
        structuredData={homeStructuredData(projects)}
      />
      <Hero />
      <About />
      <Portfolio />
      <Skills />
      <Career />
      <Achievements />
      <Contact />
    </main>
  );
}
