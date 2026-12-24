"use client";

// Présentation de l'équipe en défilement automatique, du responsable aux autres
// membres. Chaque membre a sa scène : l'aplat de sa couleur, son nom en très
// grand qui glisse derrière lui, son portrait, puis son nom lettre à lettre.
// Un double rideau (terracotta, puis la couleur du membre suivant) balaie la
// scène à chaque passage.
//
// Le défilement démarre quand la section arrive à l'écran, s'arrête quand on
// la quitte ou que l'onglet est masqué, et se met en pause avec le bouton (on
// change aussi de membre au clavier, au doigt ou avec le rail du bas).
// La jauge du membre affiché sert d'horloge (Web Animations API : elle se met
// en pause et repart exactement où elle en était).
// Styles : app/globals.css (.defile-equipe).

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import type { MembreEquipe } from "@/components/Equipe";

// Durée d'un membre à l'écran, rideau compris.
const DUREE = 7000;

// « NJI-MOLUH » ne se coupe pas au tiret.
const insecable = (texte: string) => texte.replaceAll("-", "\u2011");
const deuxChiffres = (n: number) => String(n).padStart(2, "0");

function decouper(nom: string): [string, string] {
  const [prenom, ...reste] = nom.split(" ");
  return [prenom, reste.join(" ")];
}

function texteAlt(m: MembreEquipe) {
  return `${m.nom}, ${m.role.charAt(0).toLowerCase()}${m.role.slice(1)}`;
}

// Une ligne du nom : chaque lettre monte de sous sa ligne, l'une après l'autre.
function Ligne({ texte, depart }: { texte: string; depart: number }) {
  return (
    <span className="ligne-equipe" aria-hidden="true">
      {[...insecable(texte)].map((lettre, i) => (
        <span key={i} className="lettre-equipe" style={{ "--i": depart + i } as CSSProperties}>
          {lettre}
        </span>
      ))}
    </span>
  );
}

function Icone({ chemin }: { chemin: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={chemin} />
    </svg>
  );
}

export function DefileEquipe({ membres }: { membres: MembreEquipe[] }) {
  const n = membres.length;
  const [actif, setActif] = useState(0);
  // Nombre de passages : relance le rideau ; 0 = première entrée, sans rideau.
  const [tour, setTour] = useState(0);
  const [lance, setLance] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pause, setPause] = useState(false);
  const [ongletMasque, setOngletMasque] = useState(false);

  const racine = useRef<HTMLDivElement>(null);
  const jauges = useRef<(HTMLSpanElement | null)[]>([]);
  const horloge = useRef<Animation | null>(null);
  const toucher = useRef<{ x: number; y: number } | null>(null);

  const enMarche = lance && visible && !pause && !ongletMasque;

  const aller = useCallback(
    (i: number) => {
      const cible = ((i % n) + n) % n;
      if (cible === actif) return;
      setActif(cible);
      setTour((t) => t + 1);
    },
    [actif, n],
  );

  // JavaScript disponible : la première scène attend que la section soit à
  // l'écran pour faire son entrée (sans JavaScript, tout reste visible).
  useLayoutEffect(() => {
    racine.current?.setAttribute("data-js", "");
  }, []);

  useEffect(() => {
    const el = racine.current;
    if (!el) return;
    const observateur = new IntersectionObserver(
      ([entree]) => {
        setVisible(entree.isIntersecting);
        if (entree.isIntersecting) setLance(true);
      },
      { threshold: 0.45 },
    );
    observateur.observe(el);
    const surVisibilite = () => setOngletMasque(document.hidden);
    document.addEventListener("visibilitychange", surVisibilite);
    return () => {
      observateur.disconnect();
      document.removeEventListener("visibilitychange", surVisibilite);
    };
  }, []);

  // Horloge : la jauge du membre affiché se remplit en DUREE ms, puis on passe
  // au suivant (après le dernier, retour au responsable).
  useEffect(() => {
    const jauge = jauges.current[actif];
    if (!lance || !jauge || typeof jauge.animate !== "function") return;
    const animation = jauge.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: DUREE,
      easing: "linear",
      fill: "forwards",
    });
    animation.pause();
    animation.onfinish = () => aller(actif + 1);
    horloge.current = animation;
    return () => {
      animation.onfinish = null;
      animation.cancel();
      horloge.current = null;
    };
  }, [actif, lance, aller]);

  useEffect(() => {
    const animation = horloge.current;
    if (!animation) return;
    if (enMarche) animation.play();
    else animation.pause();
  }, [enMarche, actif, lance]);

  function surTouche(e: KeyboardEvent) {
    if (e.key === "ArrowRight") aller(actif + 1);
    else if (e.key === "ArrowLeft") aller(actif - 1);
    else return;
    e.preventDefault();
  }

  // Glisser du doigt vers la gauche ou la droite pour changer de membre.
  function debutToucher(e: PointerEvent) {
    toucher.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY };
  }
  function finToucher(e: PointerEvent) {
    const depart = toucher.current;
    toucher.current = null;
    if (!depart) return;
    const dx = e.clientX - depart.x;
    const dy = e.clientY - depart.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) aller(actif + (dx < 0 ? 1 : -1));
  }

  const courant = membres[actif];

  return (
    <div
      ref={racine}
      className="defile-equipe"
      data-lance={lance ? "" : undefined}
      data-ouverture={tour === 0 ? "" : undefined}
      data-pause={pause ? "" : undefined}
      role="region"
      aria-roledescription="carrousel"
      aria-label="Présentation des membres de l'équipe"
      onKeyDown={surTouche}
      onPointerDown={debutToucher}
      onPointerUp={finToucher}
      onPointerCancel={() => {
        toucher.current = null;
      }}
    >
      <div className="scenes-equipe" aria-live={enMarche ? "off" : "polite"}>
        {membres.map((m, i) => {
          const [prenom, nom] = decouper(m.nom);
          const [haut, milieu, bas] = m.champ;
          const bandeau = `${insecable(nom)}\u2003`.repeat(3);
          return (
            <div
              key={m.nom}
              className="scene-equipe"
              data-actif={i === actif ? "" : undefined}
              role="group"
              aria-roledescription="diapositive"
              aria-label={`${i + 1} sur ${n}`}
              aria-hidden={i !== actif}
            >
              <div
                className="fond-equipe"
                style={{
                  backgroundImage: `radial-gradient(60% 70% at 68% 38%, ${m.lueur} 0%, transparent 70%), linear-gradient(to bottom, ${haut}, ${milieu} 55%, ${bas})`,
                }}
              />
              <div className="bandeau-equipe" aria-hidden="true">
                <div className="bandeau-equipe__piste">
                  <span>{bandeau}</span>
                  <span>{bandeau}</span>
                </div>
              </div>
              <div className="portrait-equipe">
                <img
                  src={m.photo}
                  srcSet={m.photoHd ? `${m.photo} ${m.largeur}w, ${m.photoHd} 1200w` : undefined}
                  sizes={m.photoHd ? "(min-width: 768px) 56vw, 100vw" : undefined}
                  alt={texteAlt(m)}
                  width={m.largeur}
                  height={m.hauteur}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <div className="texte-equipe">
                <p className="numero-equipe">N° {deuxChiffres(i + 1)}</p>
                <h3 className="nom-equipe">
                  <span className="sr-only">{m.nom}</span>
                  <Ligne texte={prenom} depart={0} />
                  <Ligne texte={nom} depart={prenom.length} />
                </h3>
                <p className="role-equipe">{m.role}</p>
              </div>
            </div>
          );
        })}
      </div>

      {tour > 0 && (
        <span key={tour} className="rideau-equipe" aria-hidden="true" style={{ "--rideau": courant.champ[1] } as CSSProperties}>
          <span />
          <span />
        </span>
      )}

      <div className="haut-equipe">
        <div>
          <p className="font-condense text-[11px] uppercase tracking-[0.28em] text-craie/60 md:text-xs">L&apos;équipe ArTova</p>
          <h2 id="titre-equipe" className="mt-1 font-display text-[1.45rem] leading-tight text-craie md:text-[1.9rem]">
            Les visages d&apos;ArTova
          </h2>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <p className="mr-1 hidden font-condense text-sm tracking-[0.2em] text-craie/70 sm:block" aria-hidden="true">
            <span className="text-craie">{deuxChiffres(actif + 1)}</span> / {deuxChiffres(n)}
          </p>
          <button type="button" className="bouton-equipe" onClick={() => aller(actif - 1)} aria-label="Membre précédent">
            <Icone chemin="M15 5l-7 7 7 7" />
          </button>
          <button
            type="button"
            className="bouton-equipe"
            onClick={() => setPause((p) => !p)}
            aria-label={pause ? "Reprendre le défilement" : "Mettre le défilement en pause"}
            aria-pressed={pause}
          >
            <Icone chemin={pause ? "M8 5.5v13l10.5-6.5z" : "M9 5.5v13M15 5.5v13"} />
          </button>
          <button type="button" className="bouton-equipe" onClick={() => aller(actif + 1)} aria-label="Membre suivant">
            <Icone chemin="M9 5l7 7-7 7" />
          </button>
        </div>
      </div>

      <ol className="rail-equipe">
        {membres.map((m, i) => {
          const [prenom, nom] = decouper(m.nom);
          return (
            <li key={m.nom}>
              <button
                type="button"
                onClick={() => aller(i)}
                aria-label={`Voir ${m.nom}`}
                aria-current={i === actif ? "true" : undefined}
              >
                <span className="rail-equipe__piste">
                  <span
                    ref={(el) => {
                      jauges.current[i] = el;
                    }}
                    className="rail-equipe__jauge"
                    style={{ transform: `scaleX(${lance && i < actif ? 1 : 0})` }}
                  />
                </span>
                <span className="rail-equipe__nom">
                  <span className="text-craie/50">{deuxChiffres(i + 1)}</span> {prenom}
                  <span className="hidden lg:inline"> {insecable(nom)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
