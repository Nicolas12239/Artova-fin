// L'équipe ArTova, sur l'accueil : les quatre membres présentés tour à tour en
// défilement automatique, du responsable aux autres (components/DefileEquipe.tsx).
// Ce fichier garde les données côté serveur : la page d'accueil s'en sert aussi
// pour le JSON-LD (membres de l'organisation).
// Portraits dans public/equipe (format 4:5, WebP ; « -1200 » pour les grands écrans).

import { DefileEquipe } from "@/components/DefileEquipe";

export type MembreEquipe = {
  nom: string;
  role: string;
  photo: string;
  // Version 1200 px pour les écrans larges ou denses (absente quand l'original
  // n'est pas plus grand que la photo de base).
  photoHd?: string;
  largeur: number;
  hauteur: number;
  // Aplat de la scène : couleurs du bord de la photo, du haut vers le bas.
  champ: [string, string, string];
  // Halo derrière le portrait : la lumière du fond de studio.
  lueur: string;
};

export const RESPONSABLE: MembreEquipe = {
  nom: "Nicolas NJI-MOLUH",
  role: "Responsable ArTova et développeur web",
  photo: "/equipe/nicolas-nji-moluh.webp",
  largeur: 960,
  hauteur: 1200,
  champ: ["#0b0c17", "#0e0e1a", "#141530"],
  lueur: "#1d2150",
};

export const MEMBRES: MembreEquipe[] = [
  {
    nom: "Charles AGBOLI",
    role: "Expert communication",
    photo: "/equipe/charles-agboli.webp",
    photoHd: "/equipe/charles-agboli-1200.webp",
    largeur: 720,
    hauteur: 900,
    champ: ["#160a07", "#1c0d09", "#150805"],
    lueur: "#3a1f17",
  },
  {
    nom: "Joseph DICK",
    role: "Designer et développeur web",
    photo: "/equipe/joseph-dick.webp",
    photoHd: "/equipe/joseph-dick-1200.webp",
    largeur: 720,
    hauteur: 900,
    champ: ["#151515", "#1a1a1a", "#161616"],
    lueur: "#3a3839",
  },
  {
    nom: "Christian EZIKPE",
    role: "Photographe, vidéaste monteur",
    photo: "/equipe/christian-ezikpe.webp",
    photoHd: "/equipe/christian-ezikpe-1200.webp",
    largeur: 720,
    hauteur: 900,
    champ: ["#4b3525", "#3a2a1d", "#271b13"],
    lueur: "#6d4e39",
  },
];

export const EQUIPE: MembreEquipe[] = [RESPONSABLE, ...MEMBRES];

export function SectionEquipe() {
  return (
    <section id="equipe" aria-labelledby="titre-equipe" className="scroll-mt-16 bg-encre">
      <DefileEquipe membres={EQUIPE} />
    </section>
  );
}
