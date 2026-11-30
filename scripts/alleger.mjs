// La page n'a aucune interaction : le JavaScript que Next.js ajoute pour
// "réhydrater" React dans le navigateur ne sert à rien. On le retire du HTML
// après le build.
//
// Attention : si un composant "use client" est ajouté un jour, il faut retirer
// ce script de la commande "build" dans package.json, sinon il ne marchera pas.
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
