/** The root layout is shared, so mark the exported Spanish pages as lang="es" after the build. */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "out", "es");
const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith(".html"));
for (const page of pages) {
  const file = join(root, page);
  const html = readFileSync(file, "utf8");
  const next = html
    .replace('<html lang="en"', '<html lang="es"')
    .replace('\\"html\\",null,{\\"lang\\":\\"en\\"', '\\"html\\",null,{\\"lang\\":\\"es\\"');
  if (next === html) throw new Error(`No lang attribute found in ${file}`);
  writeFileSync(file, next);
}
console.log(`Marked ${pages.length} pages as Spanish`);
