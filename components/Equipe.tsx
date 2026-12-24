// L'équipe ArTova, affichée sur l'accueil : le responsable en haut, les trois
// autres membres sur une ligne en dessous. Portraits dans public/equipe
// (format 4:5, réduits en WebP).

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

function Portrait({ membre, principal = false }: { membre: MembreEquipe; principal?: boolean }) {
  return (
    <figure className="group">
      <div className="aspect-[4/5] overflow-hidden bg-panel">
        <img
          src={membre.photo}
          alt={`${membre.nom}, ${membre.role.charAt(0).toLowerCase()}${membre.role.slice(1)}`}
          width={membre.largeur}
          height={membre.hauteur}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]"
        />
      </div>
      <figcaption className={principal ? "mt-5 text-center" : "mt-3 text-center sm:mt-4"}>
        <p
          className={
            principal
              ? "font-display text-2xl leading-tight sm:text-3xl"
              : "font-display text-[15px] leading-tight sm:text-xl md:text-2xl"
          }
        >
          {membre.nom}
        </p>
        <p
          className={
            principal
              ? "mt-2 text-balance text-xs uppercase tracking-[0.18em] text-terracotta"
              : "mt-1.5 text-balance text-[11px] uppercase leading-snug tracking-[0.06em] text-gris sm:text-xs sm:tracking-[0.16em]"
          }
        >
          {membre.role}
        </p>
      </figcaption>
    </figure>
  );
}

export function SectionEquipe() {
  return (
    <section id="equipe" aria-labelledby="titre-equipe" className="scroll-mt-20 border-t border-fil bg-craie">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:px-8 md:py-24">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-terracotta">L&apos;équipe</p>
          <h2 id="titre-equipe" className="mt-3 font-display text-3xl leading-tight sm:text-4xl md:text-5xl">
            Les visages d&apos;ArTova
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gris">
            Ils font vivre ArTova au quotidien : la plateforme, sa communication et son image, au service des
            artistes du Togo.
          </p>
        </div>

        <div className="mx-auto mt-12 w-[62%] max-w-[340px] md:mt-14">
          <Portrait membre={RESPONSABLE} principal />
        </div>

        <ul className="mx-auto mt-12 grid max-w-4xl grid-cols-3 gap-3 sm:gap-6 md:mt-16 md:gap-10">
          {MEMBRES.map((m) => (
            <li key={m.nom}>
              <Portrait membre={m} />
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-xs text-gris/80">Portraits : Eveadah Studios</p>
      </div>
    </section>
  );
}
