// L'équipe ArTova, sur l'accueil, en polyptyque : chaque portrait se fond dans
// un aplat de sa propre couleur (prélevée sur le bord de la photo, là où se fait
// le fondu), le responsable sur un grand panneau, les trois autres en triptyque
// juste en dessous. Comme les artistes de la plateforme (couleur principale,
// accent, fond), chacun a son univers : trois couleurs tirées de son portrait.
// Styles des aplats et des fondus : app/globals.css (.champ-equipe).
// Portraits dans public/equipe (format 4:5, réduits en WebP).

export type MembreEquipe = {
  nom: string;
  role: string;
  photo: string;
  largeur: number;
  hauteur: number;
  // Aplat : couleurs du bord de la photo, du haut vers le bas.
  champ: [string, string, string];
  // Univers : fond du portrait, vêtement, détail.
  univers: [string, string, string];
};

export const RESPONSABLE: MembreEquipe = {
  nom: "Nicolas NJI-MOLUH",
  role: "Responsable ArTova et développeur web",
  photo: "/equipe/nicolas-nji-moluh.webp",
  largeur: 960,
  hauteur: 1200,
  champ: ["#0b0c17", "#0e0e1a", "#141530"],
  univers: ["#101130", "#6b6097", "#f8efec"],
};

export const MEMBRES: MembreEquipe[] = [
  {
    nom: "Charles AGBOLI",
    role: "Expert communication",
    photo: "/equipe/charles-agboli.webp",
    largeur: 720,
    hauteur: 900,
    champ: ["#160a07", "#1c0d09", "#150805"],
    univers: ["#301a15", "#8c7072", "#272535"],
  },
  {
    nom: "Joseph DICK",
    role: "Designer et développeur web",
    photo: "/equipe/joseph-dick.webp",
    largeur: 720,
    hauteur: 900,
    champ: ["#151515", "#1a1a1a", "#161616"],
    univers: ["#333132", "#beb4bd", "#636a94"],
  },
  {
    nom: "Christian EZIKPE",
    role: "Photographe, vidéaste monteur",
    photo: "/equipe/christian-ezikpe.webp",
    largeur: 720,
    hauteur: 900,
    champ: ["#4b3525", "#3a2a1d", "#271b13"],
    univers: ["#6d4e39", "#281f29", "#e4be98"],
  },
];

export const EQUIPE: MembreEquipe[] = [RESPONSABLE, ...MEMBRES];

// « NJI-MOLUH » ne se coupe pas au tiret.
const insecable = (texte: string) => texte.replaceAll("-", "\u2011");

function texteAlt(m: MembreEquipe) {
  return `${m.nom}, ${m.role.charAt(0).toLowerCase()}${m.role.slice(1)}`;
}

function Univers({ membre, grand = false }: { membre: MembreEquipe; grand?: boolean }) {
  return (
    <span aria-hidden="true" className={`univers-equipe ${grand ? "univers-equipe--grand" : ""}`}>
      {membre.univers.map((c) => (
        <span key={c} style={{ backgroundColor: c }} />
      ))}
    </span>
  );
}

function PanneauResponsable({ membre }: { membre: MembreEquipe }) {
  const [haut, milieu, bas] = membre.champ;
  const [prenom, ...nom] = membre.nom.split(" ");
  return (
    <figure
      className="champ-equipe champ-equipe--large"
      style={{ backgroundImage: `linear-gradient(to bottom, ${haut}, ${milieu} 50%, ${bas})` }}
    >
      <img
        src={membre.photo}
        alt={texteAlt(membre)}
        width={membre.largeur}
        height={membre.hauteur}
        loading="lazy"
        decoding="async"
        className="champ-equipe__photo"
      />
      <figcaption className="champ-equipe__texte">
        <p className="text-[13px] leading-snug text-craie/75 md:text-[15px]">{membre.role}</p>
        <p className="mt-3 font-display text-[3.1rem] leading-[0.92] text-craie sm:text-[4rem] md:mt-4 md:text-[4.4rem] lg:text-[5.4rem]">
          {prenom}
          <br />
          {insecable(nom.join(" "))}
        </p>
        <Univers membre={membre} grand />
      </figcaption>
    </figure>
  );
}

function PanneauMembre({ membre }: { membre: MembreEquipe }) {
  const [prenom, ...nom] = membre.nom.split(" ");
  return (
    <figure className="champ-equipe champ-equipe--haut" style={{ backgroundColor: membre.champ[2] }}>
      <img
        src={membre.photo}
        alt={texteAlt(membre)}
        width={membre.largeur}
        height={membre.hauteur}
        loading="lazy"
        decoding="async"
        className="champ-equipe__photo"
      />
      <figcaption className="champ-equipe__texte">
        {/* Prénom puis nom, sur deux lignes dans les trois panneaux : les rôles
            s'alignent quelle que soit la largeur. */}
        <p className="font-display text-[1rem] leading-[1.05] text-craie sm:text-[1.5rem] md:text-[1.9rem] lg:text-[2.1rem]">
          {prenom}
          <br />
          {insecable(nom.join(" "))}
        </p>
        <p className="mt-1 text-[11px] leading-snug text-craie/75 sm:mt-2 sm:text-[13px] md:text-[14px]">
          {membre.role}
        </p>
        <Univers membre={membre} />
      </figcaption>
    </figure>
  );
}

export function SectionEquipe() {
  return (
    <section id="equipe" aria-labelledby="titre-equipe" className="scroll-mt-20 border-t border-fil bg-creme">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 md:px-8 md:pb-28 md:pt-24">
        <header className="grid gap-5 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-16">
          <h2 id="titre-equipe" className="font-display text-[2.6rem] leading-[1.02] text-encre sm:text-5xl md:text-[4.25rem]">
            Les visages d&apos;ArTova
          </h2>
          <p className="max-w-md text-[15px] leading-relaxed text-encre/75 md:justify-self-end md:pb-2">
            Quatre personnes font vivre ArTova au quotidien. Comme nos artistes, chacun a son univers : trois
            couleurs tirées de son portrait.
          </p>
        </header>

        <div className="mt-12 grid gap-1 md:mt-16">
          <PanneauResponsable membre={RESPONSABLE} />
          <ul className="grid grid-cols-3 gap-1">
            {MEMBRES.map((m) => (
              <li key={m.nom} className="flex">
                <PanneauMembre membre={m} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
