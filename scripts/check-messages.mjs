// npm run check:messages
// Makes sure messages/en.json and messages/ar.json have exactly the same keys,
// and that every message is valid ICU (plurals, {placeholders}, <tags>).
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const load = (locale) => JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));
const flatten = (obj, prefix = "") =>
  Object.entries(obj).flatMap(([key, value]) =>
    typeof value === "object" ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]],
  );

const files = { en: Object.fromEntries(flatten(load("en"))), ar: Object.fromEntries(flatten(load("ar"))) };
const problems = [];

for (const [a, b] of [["en", "ar"], ["ar", "en"]]) {
  for (const key of Object.keys(files[a])) {
    if (!(key in files[b])) problems.push(`"${key}" is in ${a}.json but missing in ${b}.json`);
  }
}

let IntlMessageFormat = null;
try {
  IntlMessageFormat = require("intl-messageformat").IntlMessageFormat; // comes with next-intl
} catch {
  console.warn("intl-messageformat not found, skipping ICU syntax check");
}
if (IntlMessageFormat) {
  for (const [locale, messages] of Object.entries(files)) {
    for (const [key, message] of Object.entries(messages)) {
      try {
        new IntlMessageFormat(message, locale);
      } catch (error) {
        problems.push(`${locale}.json → "${key}": ${error.message}`);
      }
    }
  }
}

const todos = Object.entries(files.en).filter(([, m]) => m.startsWith("TODO")).map(([k]) => k);
if (todos.length) console.warn(`Still TODO: ${todos.join(", ")}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`messages OK — ${Object.keys(files.en).length} keys in both languages`);
