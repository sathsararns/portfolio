import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { CV_URL } from "@/data/utils";
import { Icon } from "@/components/ui/icon";
const links = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Experience" },
  { id: "contact", label: "Contact" },
];
export default function Header() {
  const router = useRouter();
  const home = router.pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [router.asPath]);
  useEffect(() => {
    if (!home) return;
    const update = () => {
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 4
      ) {
        setActive("contact");
        return;
      }
      const visible = links.filter(({ id }) => {
        const node = document.getElementById(id);
        return node && node.getBoundingClientRect().top <= 170;
      });
      setActive(visible[visible.length - 1]?.id ?? "home");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        header.current
          ?.querySelector<HTMLButtonElement>(".menu-toggle")
          ?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header className="site-header" ref={header}>
      <div className="container nav-shell">
        <Link href="/" className="brand" aria-label="Sathsara Ranasooriya home">
          <span className="brand-mark">
            SR
            <span />
          </span>
          <span className="brand-name">
            Sathsara Ranasooriya
            <small>DATA ANALYTICS &amp; BUSINESS ANALYSIS</small>
          </span>
        </Link>
        <button
          className="menu-toggle icon-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={"primary-nav" + (open ? " is-open" : "")}
        >
          {links.map(({ id, label }) => (
            <Link
              key={id}
              href={home ? "#" + id : "/#" + id}
              className={
                home && active === id ? "nav-link is-active" : "nav-link"
              }
              aria-current={home && active === id ? "location" : undefined}
              onClick={() => {
                setOpen(false);
                setActive(id);
              }}
            >
              {label}
            </Link>
          ))}
          <a
            href={CV_URL}
            download
            className="button button-primary nav-resume"
          >
            <Icon name="download" />
            Download CV
          </a>
        </nav>
      </div>
    </header>
  );
}
