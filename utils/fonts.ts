import localFont from "next/font/local";

export const inter = localFont({
  src: "../public/fonts/inter/Inter-Latin-Variable.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
  fallback: ["Arial", "sans-serif"],
});
