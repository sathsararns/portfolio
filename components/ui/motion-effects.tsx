import { useEffect } from "react";
import { useRouter } from "next/router";

// Progressive enhancement: content stays visible without JavaScript or animation
// support. Only opacity and transforms animate; layout and scroll positions stay put.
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
].join(",");

export function MotionEffects() {
  const router = useRouter();
  // Hash navigation should scroll normally without restarting every reveal.
  const route = router.asPath.split(/[?#]/)[0];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const active = new Map<HTMLElement, Animation>();
    const seen = new WeakSet<HTMLElement>();
    let observer: IntersectionObserver | null = null;
    let frame = 0;
    let disposed = false;

    const stop = () => {
      observer?.disconnect();
      observer = null;
      active.forEach((animation) => animation.cancel());
      active.clear();
    };

    const enter = (node: HTMLElement, delay = 0, fade = true) => {
      if (seen.has(node)) return;
      seen.add(node);
      if (
        preference.matches ||
        document.visibilityState === "hidden" ||
        node.contains(document.activeElement)
      )
        return;

      const animation = node.animate(
        [
          { opacity: fade ? 0 : 1, transform: "translateY(12px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 480,
          delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          // No persistent hidden styles or compositing layers after the reveal.
          fill: "backwards",
        },
      );
      active.set(node, animation);
      animation.onfinish = () => active.delete(node);
      animation.oncancel = () => active.delete(node);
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

      if (!window.location.hash && window.scrollY < 80) {
        // Keep the primary heading and original photograph fully visible for LCP.
        main
          .querySelectorAll<HTMLElement>(
            ".hero h1, .hero-portrait, .case-hero h1",
          )
          .forEach((node) => enter(node, 0, false));
        main
          .querySelectorAll<HTMLElement>(
            ".hero-lead, .hero-description, .hero-copy .button-row, .hero-socials, .case-intro, .case-hero .button-row",
          )
          .forEach((node, index) => enter(node, Math.min(index * 45, 135)));
      }

      observer = new IntersectionObserver(
        (entries) => {
          let index = 0;
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer?.unobserve(entry.target);
            enter(entry.target as HTMLElement, Math.min(index++ * 45, 90));
          });
        },
        { rootMargin: "0px 0px 32px 0px", threshold: 0 },
      );

      main.querySelectorAll<HTMLElement>(revealTargets).forEach((node) => {
        // Closed disclosures and content already on screen remain immediately visible.
        if (
          !node.getClientRects().length ||
          node.getBoundingClientRect().top < innerHeight
        )
          return;
        observer?.observe(node);
      });
    };

    const onFocus = (event: FocusEvent) => {
      active.forEach((animation, node) => {
        if (event.target instanceof Node && node.contains(event.target))
          animation.cancel();
      });
    };
    const onPreference = () => (preference.matches ? stop() : start());
    // Allow Next.js and the existing hash/return-position restoration to finish first.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(start);
    });
    preference.addEventListener("change", onPreference);
    document.addEventListener("focusin", onFocus);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("focusin", onFocus);
      stop();
    };
  }, [route]);

  return null;
}
