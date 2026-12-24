// L'équipe ArTova, sur l'accueil, présentée comme un accrochage de galerie :
// portraits encadrés (baguette, passe-partout) sur un mur éclairé, et cartels
// comme ceux des œuvres. Le responsable en haut, les trois autres membres sur
// une ligne en dessous. Styles du mur et des cadres : app/globals.css (.mur-equipe).
// Portraits dans public/equipe (format 4:5, réduits en WebP).

export type MembreEquipe = {
  nom: string;
  role: string;
  photo: string;
  largeur: number;
  hauteur: number;
};

export const RESPONSABLE: MembreEquipe = {
  nom: "Nicolas NJI-MOLUH",
  role: "Responsable ArTova et développeur web",
  photo: "/equipe/nicolas-nji-moluh.webp",
  largeur: 960,
  hauteur: 1200,
};

export const MEMBRES: MembreEquipe[] = [
  {
    nom: "Charles AGBOLI",
    role: "Expert communication",
    photo: "/equipe/charles-agboli.webp",
    largeur: 720,
    hauteur: 900,
  },
  {
    nom: "Joseph DICK",
    role: "Designer et développeur web",
    photo: "/equipe/joseph-dick.webp",
    largeur: 720,
    hauteur: 900,
  },
  {
    nom: "Christian EZIKPE",
    role: "Photographe, vidéaste monteur",
    photo: "/equipe/christian-ezikpe.webp",
    largeur: 720,
    hauteur: 900,
  },
];

export const EQUIPE: MembreEquipe[] = [RESPONSABLE, ...MEMBRES];

const CREDIT = "Portrait : Eveadah Studios";

// Portrait encadré, avec le halo du projecteur qui l'éclaire sur le mur.
function Cadre({ membre, principal = false }: { membre: MembreEquipe; principal?: boolean }) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="spot-equipe" />
      <div className={`cadre-equipe ${principal ? "cadre-equipe--principal" : ""}`}>
        <div className="passe-partout-equipe">
          <img
            src={membre.photo}
            alt={`${membre.nom}, ${membre.role.charAt(0).toLowerCase()}${membre.role.slice(1)}`}
            width={membre.largeur}
            height={membre.hauteur}
            loading="lazy"
            decoding="async"
            className="block aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

// Cartel : ce qu'on lit à côté d'une œuvre (ici le nom, la fonction, le crédit).
function Cartel({ membre, principal = false }: { membre: MembreEquipe; principal?: boolean }) {
  return (
    <div>
      <p
        className={
          principal
            ? "font-display text-[1.7rem] leading-[1.1] text-encre md:text-[2rem]"
            : "font-display text-[1rem] leading-[1.15] text-encre sm:text-[1.35rem] md:text-[1.55rem]"
        }
      >
        {membre.nom.replaceAll("-", "\u2011")}
      </p>
      <p
        className={
          principal
            ? "mt-2 text-[15px] leading-snug text-encre/80"
            : "mt-1 text-[11.5px] leading-snug text-encre/80 sm:mt-1.5 sm:text-[13.5px]"
        }
      >
        {membre.role}
      </p>
      <p
        className={
          principal
            ? "mt-3 text-[12px] italic text-encre/65"
            : "mt-2 hidden text-[11.5px] italic text-encre/65 sm:block"
        }
      >
        {CREDIT}
      </p>
    </div>
  );
}

export function SectionEquipe() {
  return (
    <section id="equipe" aria-labelledby="titre-equipe" className="mur-equipe scroll-mt-20 overflow-x-clip border-y border-fil">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 md:px-8 md:pb-28 md:pt-24">
        <header className="max-w-xl">
          <h2 id="titre-equipe" className="font-display text-[2.6rem] leading-[1.02] text-encre sm:text-5xl md:text-[4.25rem]">
            Les visages d&apos;ArTova
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-encre/75">
            Quatre personnes font vivre ArTova au quotidien : la plateforme, sa communication et son image, au
            service des artistes du Togo.
          </p>
        </header>

        <figure className="relative mx-auto mt-14 w-[64%] max-w-[360px] md:mt-12">
          <Cadre membre={RESPONSABLE} principal />
          <figcaption className="mt-6 md:absolute md:bottom-[12%] md:left-full md:mt-0 md:w-72 md:pl-12 lg:pl-14">
            <Cartel membre={RESPONSABLE} principal />
          </figcaption>
        </figure>

        <ul className="mx-auto mt-16 grid max-w-4xl grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-10 md:mt-24 md:gap-x-16 lg:gap-x-20">
          {MEMBRES.map((m) => (
            <li key={m.nom}>
              <figure>
                <Cadre membre={m} />
                <figcaption className="mt-4 sm:mt-6">
                  <Cartel membre={m} />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-[11.5px] italic text-encre/65 sm:hidden">
          Portraits : Eveadah Studios
        </p>
      </div>
    </section>
  );
}
