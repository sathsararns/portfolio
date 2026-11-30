import type { SVGProps } from "react";

export type IconName =
  | "arrow"
  | "external"
  | "download"
  | "mail"
  | "phone"
  | "linkedin"
  | "github"
  | "menu"
  | "close"
  | "chart"
  | "dashboard"
  | "database"
  | "workflow"
  | "briefcase"
  | "document"
  | "graduation"
  | "award"
  | "check"
  | "chevron"
  | "left"
  | "right"
  | "up"
  | "expand"
  | "play"
  | "pause"
  | "search";
const paths: Record<IconName, React.ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 6 9 7 9-7" />
    </>
  ),
  phone: (
    <path d="M8 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-4l-5-2-2 2a15 15 0 0 1-6-6l2-2-2-5Z" />
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 10v7m0-10v.1M11 17v-7m0 3c0-4 6-4 6 0v4" />
    </>
  ),
  github: (
    <>
      <path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .2-1.5-.5-2.2 3-.4 5.5-1.5 5.5-5.8 0-1.2-.5-2.3-1.3-3.2.2-.8.2-2-.2-3.3 0 0-1.2-.4-3.8 1.3a13 13 0 0 0-6.4 0C5.7 3.1 4.5 3.5 4.5 3.5c-.4 1.3-.4 2.5-.2 3.3A4.8 4.8 0 0 0 3 10c0 4.3 2.5 5.4 5.5 5.8C7.8 16.5 8 17 8 18v4" />
    </>
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chart: (
    <>
      <path d="M4 3v17h17M8 14l4-5 4 3 5-7" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="4" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="11" width="7" height="10" rx="1" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
    </>
  ),
  workflow: (
    <>
      <rect x="8" y="3" width="8" height="5" rx="1" />
      <rect x="2" y="16" width="7" height="5" rx="1" />
      <rect x="15" y="16" width="7" height="5" rx="1" />
      <path d="M12 8v4H5v4m7-4h7v4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V3h8v4M3 13c6 3 12 3 18 0M12 12v4" />
    </>
  ),
  document: (
    <>
      <path d="M14 3H5v18h14V8l-5-5Zm0 0v5h5M8 12h8M8 16h6" />
    </>
  ),
  graduation: (
    <>
      <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6M22 9v7" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="m8 12-2 9 6-3 6 3-2-9" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  left: <path d="m14 5-7 7 7 7" />,
  right: <path d="m10 5 7 7-7 7" />,
  up: <path d="m6 14 6-6 6 6" />,
  expand: (
    <>
      <path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6" />
    </>
  ),
  play: <path d="m8 4 12 8-12 8V4Z" />,
  pause: (
    <>
      <path d="M8 4v16M16 4v16" />
    </>
  ),
  search: (
    <>
      <circle cx="10" cy="10" r="6" />
      <path d="m15 15 6 6" />
    </>
  ),
};
export function Icon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
