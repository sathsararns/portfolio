import { useEffect } from "react";
import { useRouter } from "next/router";

const revealTargets = [
  ".section-heading",
  ".featured-case",
  ".supporting-heading",
  ".supporting-project",
  ".about-heading",
  ".about-narrative",
  ".analyst-skill",
  ".background-entry",
  ".certifications-heading",
  ".certification-list > li",
  ".award-row",
  ".contact-grid > div",
  ".case-section > h2",
  ".dataset-facts",
  ".budget-model",
  ".method-list > li",
  ".report-page-list > div",
  ".screenshot-card",
  ".finding-list > article",
  ".case-next",
  ".case-contact",
  ".footer-shell > div",
].join(",");

// Native animations progressively enhance visible, server-rendered content.
// No hidden CSS, scroll interception, new dependency, or image replacement.
export function MotionEffects() {
  const router = useRouter();
  const route = router.asPath.split(/[?#]/)[0];

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<HTMLElement, Animation>();
    const seen = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | null = null;
    let frame = 0;
    let progressFrame = 0;
    let disposed = false;

    const updateProgress = () => {
      progressFrame = 0;
      const distance = document.documentElement.scrollHeight - innerHeight;
      const progress =
        distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
      document
        .querySelector<HTMLElement>(".page-scroll-progress")
        ?.style.setProperty("transform", `scaleX(${progress})`);
    };
    const scheduleProgress = () => {
      if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
    };
    const stop = () => {
      observer?.disconnect();
      observer = null;
      active.forEach((animation) => animation.cancel());
      active.clear();
    };

    const enter = (
      node: HTMLElement,
      delay = 0,
      fade = true,
      child = false,
    ) => {
      if (seen.has(node)) return;
      seen.add(node);
      if (
        preference.matches ||
        document.visibilityState === "hidden" ||
        node.contains(document.activeElement)
      )
        return;

      let from = child ? "translateY(14px)" : "translateY(28px)";
      if (node.matches(".section-heading, .about-heading"))
        from = "translateX(-22px)";
      if (node.matches(".about-narrative, .award-row, .contact-details"))
        from = "translateX(22px)";
      if (node.matches(".featured-case, .supporting-project, .screenshot-card"))
        from = "translateY(32px) scale(0.985)";
      if (node.matches(".hero-portrait")) from = "translateX(24px) scale(0.97)";
      if (node.matches(".hero h1, .case-hero h1")) from = "translateX(-20px)";

      const animation = node.animate(
        [
          { opacity: fade ? 0 : 1, transform: from },
          { opacity: 1, transform: "translate(0, 0) scale(1)" },
        ],
        {
          duration: child ? 540 : 720,
          delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
      active.set(node, animation);
      animation.onfinish = () => active.delete(node);
      animation.oncancel = () => active.delete(node);

      if (child) return;
      let children = "";
      if (node.matches(".featured-case"))
        children =
          ".project-category, .project-summary, .tags > li, .featured-metrics > div, .project-actions";
      if (node.matches(".supporting-project"))
        children =
          ".supporting-project-body > p, .supporting-project-body > h4, .tags > li, .project-actions";
      if (node.matches(".analyst-skill"))
        children = "h3, p, li, .skill-evidence";
      if (
        node.matches(".about-narrative, .background-entry, .contact-grid > div")
      )
        children = "h2, h3, p, li, .contact-detail-link";
      if (node.matches(".dataset-facts, .budget-model"))
        children = "dt, dd, .model-dimensions > span, .model-facts > div";
      if (children)
        node
          .querySelectorAll<HTMLElement>(children)
          .forEach((element, index) =>
            enter(element, delay + Math.min(60 + index * 35, 240), true, true),
          );
    };

    const start = () => {
      stop();
      if (
        disposed ||
        preference.matches ||
        typeof HTMLElement.prototype.animate !== "function" ||
        !("IntersectionObserver" in window)
      )
        return;
      const main = document.querySelector("main");
      if (!main) return;

      if (!location.hash && scrollY < 80) {
        // Keep the primary heading and portrait opaque for immediate readability.
        main
          .querySelectorAll<HTMLElement>(
            ".hero h1, .hero-portrait, .case-hero h1",
          )
          .forEach((node) => enter(node, 0, false));
        main
          .querySelectorAll<HTMLElement>(
            ".hero-label, .hero-lead, .hero-description, .hero-copy .button-row, .hero-socials, .case-hero .eyebrow, .case-intro, .case-hero .button-row",
          )
          .forEach((node, index) =>
            enter(node, Math.min(index * 70, 280), true, true),
          );
      }

      observer = new IntersectionObserver(
        (entries) => {
          let index = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer?.unobserve(entry.target);
            enter(entry.target as HTMLElement, Math.min(index++ * 80, 160));
          });
        },
        { rootMargin: "0px 0px 48px 0px", threshold: 0 },
      );
      document.querySelectorAll<HTMLElement>(revealTargets).forEach((node) => {
        if (
          !node.getClientRects().length ||
          node.getBoundingClientRect().top < innerHeight
        )
          return;
        observer?.observe(node);
      });
    };

    const onFocus = (event: FocusEvent) =>
      active.forEach((animation, node) => {
        if (event.target instanceof Node && node.contains(event.target))
          animation.cancel();
      });
    const onPreference = () => (preference.matches ? stop() : start());
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        start();
        updateProgress();
      });
    });
    preference.addEventListener("change", onPreference);
    document.addEventListener("focusin", onFocus);
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress, { passive: true });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(progressFrame);
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("focusin", onFocus);
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      stop();
    };
  }, [route]);
  return null;
}
