import {
  competences,
  experiences,
  formations,
  interets,
  langues,
  profil,
  projets,
  reseaux,
} from "@/data/cv";
import { coordonnees } from "@/data/coordonnees";

type Etape = (typeof experiences)[number];

function Parcours({ titre, etapes }: { titre: string; etapes: Etape[] }) {
  return (
    <section>
      <h2>{titre}</h2>
      <div className="frise">
        {etapes.map((etape) => (
          <article key={etape.titre}>
            <h3>{etape.titre}</h3>
            <p className="meta">
              {etape.periode} · {etape.structure}, {etape.ville}
            </p>
            {etape.details.length > 0 && (
              <ul>
                {etape.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const lignes = [
    {
      libelle: "Adresse e-mail",
      valeur: coordonnees.email,
      lien: `mailto:${coordonnees.email}`,
    },
    {
      libelle: "Téléphone",
      valeur: coordonnees.telephone,
      lien: `tel:${coordonnees.telephone.replace(/\s/g, "")}`,
    },
    { libelle: "Permis", valeur: coordonnees.permis, lien: null },
  ];

  // En développement, les champs vides restent visibles pour savoir quoi remplir.
  const enDev = process.env.NODE_ENV === "development";
  const visibles = lignes.filter((ligne) => ligne.valeur || enDev);

  return (
    <ul className="contact">
      {visibles.map(({ libelle, valeur, lien }) => (
        <li key={libelle}>
          {!valeur ? (
            <span className="a-completer">{libelle} à compléter</span>
          ) : lien ? (
            <a href={lien}>{valeur}</a>
          ) : (
            valeur
          )}
        </li>
      ))}
      {reseaux.map(({ nom, pseudo, url }) => (
        <li key={nom}>
          {nom} : <a href={url}>{pseudo}</a>
        </li>
      ))}
    </ul>
  );
}

function Etiquettes({ elements }: { elements: string[] }) {
  return (
    <ul className="etiquettes">
      {elements.map((element) => (
        <li key={element}>{element}</li>
      ))}
    </ul>
  );
}

export default function Page() {
  return (
    <div className="page">
      <header>
        <h1>
          {profil.prenom} {profil.nom}
        </h1>
        <p>{profil.recherche}</p>
        <Contact />
      </header>

      <div className="corps">
        <main>
          <Parcours titre="Diplômes et formations" etapes={formations} />
          <Parcours titre="Expériences" etapes={experiences} />

          <section>
            <h2>Projets</h2>
            <div className="projets">
              {projets.map((projet) => (
                <article key={projet.nom}>
                  <h3>{projet.nom}</h3>
                  <p className="meta">{projet.contexte}</p>
                  {projet.details.map((detail) => (
                    <p key={detail}>{detail}</p>
                  ))}
                  <Etiquettes elements={projet.technos.split(", ")} />
                </article>
              ))}
            </div>
          </section>
        </main>

        <aside>
          <section>
            <h2>Compétences</h2>
            <Etiquettes elements={competences.flatMap((groupe) => groupe.split(", "))} />
          </section>

          <section>
            <h2>Langues</h2>
            <ul className="liste">
              {langues.map(({ langue, niveau }) => (
                <li key={langue}>
                  <span>{langue}</span>
                  <span className="meta">{niveau}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Centres d&apos;intérêt</h2>
            <ul className="liste">
              {interets.map((interet) => (
                <li key={interet}>{interet}</li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
