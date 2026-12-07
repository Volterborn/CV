import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dossier = "out";
const pages = readdirSync(dossier, { recursive: true }).filter((f) => f.endsWith(".html"));

for (const page of pages) {
  const chemin = join(dossier, page);
  const html = readFileSync(chemin, "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "")
    .replace(/<link\b[^>]*\bas="script"[^>]*>/g, "");
  writeFileSync(chemin, html);
  console.log(`JavaScript retiré : ${chemin}`);
}
