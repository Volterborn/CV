import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alexy Ringard, CV",
  description:
    "CV d'Alexy Ringard, étudiant en BUT Informatique, à la recherche d'un stage en développement d'applications à partir de mars 2027.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
