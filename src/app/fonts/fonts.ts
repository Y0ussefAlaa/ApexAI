import localFont from "next/font/local";

// Fonts live inside the project (self-hosted): no Google Fonts request at build
// or runtime. Files come from the @fontsource packages (OFL license).

export const barlow = localFont({
  src: [
    { path: "./barlow-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./barlow-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./barlow-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

export const barlowCondensed = localFont({
  src: [
    { path: "./barlow-condensed-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./barlow-condensed-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./barlow-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

// Variable font: weight 100–900 and width 62.5–100%.
// Headings use the condensed width in Arabic (font-stretch-condensed).
// Not preloaded so English pages don't download it up front.
export const notoSansArabic = localFont({
  src: "./noto-sans-arabic-arabic-standard-normal.woff2",
  variable: "--font-noto-arabic",
  weight: "100 900",
  style: "normal",
  display: "swap",
  preload: false,
  declarations: [{ prop: "font-stretch", value: "62.5% 100%" }],
});
