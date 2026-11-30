# CV en ligne (Next.js)

## Compléter ses coordonnées

Ouvrir `data/coordonnees.ts` et écrire l'adresse e-mail, le téléphone et le
permis entre les guillemets. Une ligne vide n'apparaît pas sur le site en ligne.

Le site est public : un numéro de téléphone ou une adresse e-mail écrits ici
peuvent être lus par n'importe qui, y compris des robots.

Le reste du contenu du CV est dans `data/cv.ts`.

## Lancer en local

```
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Construire le site

```
npm run build
```

Le site statique est généré dans `out/`. Le script `scripts/alleger.mjs` retire
ensuite le JavaScript, inutile pour cette page. Si un composant `"use client"`
est ajouté, retirer ce script de la commande `build`.

## Publier sur GitHub Pages

1. Créer un dépôt sur GitHub et y pousser ce dossier sur la branche `main`.
2. Dans le dépôt : Settings, Pages, Source : **GitHub Actions**.
3. Le workflow `.github/workflows/deploy.yml` construit et publie le site à
   chaque push. S'il a échoué avant l'étape 2, le relancer depuis l'onglet
   Actions.
