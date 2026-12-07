// The data sources Apex supports.
// The landing page shows them as chips; later the app's "Connect your data"
// screen reads this same list, so a new source is added in one place.
// `key` = translation key in messages/*.json → "Sources"
// `dot` is a full Tailwind class on purpose (Tailwind only sees complete class names).
export const dataSources = [
  { key: "excel", dot: "bg-success" },
  { key: "csv", dot: "bg-info" },
  { key: "sheets", dot: "bg-warning" },
] as const;

export type DataSourceKey = (typeof dataSources)[number]["key"];
