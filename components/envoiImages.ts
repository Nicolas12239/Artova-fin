"use client";

import { startTransition, useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { unstable_isUnrecognizedActionError, unstable_rethrow } from "next/navigation";
import { TAILLE_MAX_ENVOI } from "@/lib/documents";

const FORMATS_WEB = new Set(["image/jpeg", "image/png", "image/webp"]);
const EXTENSIONS_IMAGES = /\.(jpe?g|png|webp|heic|heif|avif|gif|tiff?|bmp)$/i;

// Les photos (téléphone, appareil photo, scans) peuvent peser 10 à 50 Mo et
// arriver en HEIC : on les ramène à 2400 px en JPEG dans le navigateur avant
// l'envoi. Le serveur redimensionne de toute façon ; cette étape rend surtout
// l'envoi rapide sur réseau mobile. Si le navigateur ne sait pas lire le
// format, le fichier part tel quel et le serveur le convertit.
// `forcer` : réencoder même une photo déjà légère (envoi à faire tenir sous la
// limite de l'hébergeur, voir reduireImagesDuFormulaire).
export async function reduireImage(fichier: File, coteMax = 2400, qualite = 0.88, forcer = false): Promise<File> {
  const image = fichier.type.startsWith("image/") || EXTENSIONS_IMAGES.test(fichier.name);
  if (!image || fichier.size === 0) return fichier;
  const formatWeb = FORMATS_WEB.has(fichier.type);
  if (!forcer && formatWeb && fichier.size < 1_500_000) return fichier;

  try {
    const bitmap = await createImageBitmap(fichier, { imageOrientation: "from-image" });
    const echelle = Math.min(1, coteMax / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * echelle));
    canvas.height = Math.max(1, Math.round(bitmap.height * echelle));
    const ctx = canvas.getContext("2d");
    if (!ctx) return fichier;
    // Fond blanc : sans lui, la transparence d'un PNG deviendrait noire en JPEG.
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", qualite));
    if (!blob || (formatWeb && blob.size >= fichier.size)) return fichier;
    return new File([blob], fichier.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return fichier;
  }
}

// Plus grand côté gardé par le serveur pour chaque champ (lib/upload.ts) :
// envoyer plus grand ne sert à rien et alourdit l'envoi.
const COTE_PAR_CHAMP: Record<string, number> = { banniere: 2400, portrait: 1600, image: 2000 };

// Paliers appliqués tant que l'envoi dépasse la limite : photos plus petites
// et un peu plus compressées, toujours recalculées depuis l'original.
const PALIERS = [
  { echelle: 0.8, qualite: 0.82 },
  { echelle: 0.65, qualite: 0.78 },
  { echelle: 0.5, qualite: 0.74 },
  { echelle: 0.4, qualite: 0.7 },
];

function poidsFichiers(formData: FormData): number {
  return [...formData.values()].reduce((somme, v) => somme + (v instanceof File ? v.size : 0), 0);
}

// Une bannière, un portrait et une œuvre photographiés au téléphone dépassent
// facilement à eux trois la limite de l'hébergeur (4,5 Mo par envoi) : les
// photos sont réduites jusqu'à ce que l'ensemble tienne, au lieu de refuser.
export async function reduireImagesDuFormulaire(formData: FormData, budget = TAILLE_MAX_ENVOI): Promise<void> {
  const originaux: [string, File][] = [];
  for (const [cle, valeur] of [...formData.entries()]) {
    if (!(valeur instanceof File) || valeur.size === 0) continue;
    originaux.push([cle, valeur]);
    formData.set(cle, await reduireImage(valeur, COTE_PAR_CHAMP[cle] ?? 2000));
  }
  for (const palier of PALIERS) {
    if (poidsFichiers(formData) <= budget) return;
    for (const [cle, original] of originaux) {
      const cote = Math.round((COTE_PAR_CHAMP[cle] ?? 2000) * palier.echelle);
      const reduit = await reduireImage(original, cote, palier.qualite, true);
      const actuel = formData.get(cle);
      if (actuel instanceof File && reduit.size < actuel.size) formData.set(cle, reduit);
    }
  }
}

type Etat = { erreur?: string; succes?: string } | null;

// Envoi d'un formulaire avec images : réduction préalable, et pas de remise à
// zéro du formulaire en cas d'erreur (l'utilisateur garde sa saisie).
export function useEnvoiAvecImages(
  // « never » : chaque action garde son propre type d'état précédent.
  actionServeur: (prev: never, formData: FormData) => Promise<Etat>,
  { viderApresSucces = false }: { viderApresSucces?: boolean } = {},
) {
  // Une coupure ou une mise à jour du site ne doit pas faire perdre la saisie :
  // l'échec devient un message, le formulaire reste tel quel.
  const [etat, action, enCours] = useActionState(async (prev: Etat, formData: FormData): Promise<Etat> => {
    try {
      return await actionServeur(prev as never, formData);
    } catch (erreur) {
      unstable_rethrow(erreur); // redirection après réussite : on la laisse faire
      // Chaque mise en ligne renouvelle les identifiants des actions serveur : une
      // page ouverte avant ne peut plus envoyer, réessayer échouerait à nouveau.
      if (unstable_isUnrecognizedActionError(erreur)) {
        return {
          erreur:
            "ArTova vient d'être mis à jour pendant que vous remplissiez le formulaire : rechargez la page, puis envoyez à nouveau. Une inscription en cours est retrouvée sur cet appareil (seul le mot de passe est à retaper).",
        };
      }
      console.error("[ArTova] Envoi interrompu :", erreur);
      return { erreur: "L'envoi n'a pas abouti (connexion coupée ou site mis à jour). Votre saisie est conservée : réessayez dans un instant." };
    }
  }, null);
  // Avant que la page soit prête, un envoi la rechargerait : le bouton attend.
  const prete = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [preparation, setPreparation] = useState(false);
  // L'hébergeur refuse les envois trop lourds : on le dit avant, clairement.
  const [tropLourd, setTropLourd] = useState<string | null>(null);
  const formulaire = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (viderApresSucces && etat?.succes) formulaire.current?.reset();
  }, [etat, viderApresSucces]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    formulaire.current = e.currentTarget;
    const formData = new FormData(e.currentTarget);
    setPreparation(true);
    try {
      await reduireImagesDuFormulaire(formData);
    } finally {
      setPreparation(false);
    }
    const total = poidsFichiers(formData);
    if (total > TAILLE_MAX_ENVOI) {
      // Reste trop lourd ce qui ne se réduit pas : documents (PDF, Word) ou
      // photo que le navigateur ne sait pas lire. On nomme le plus lourd.
      const plusLourd = [...formData.values()]
        .filter((v): v is File => v instanceof File)
        .sort((a, b) => b.size - a.size)[0];
      const mo = (octets: number) => (octets / 1_048_576).toFixed(1).replace(".", ",");
      setTropLourd(
        `Envoi trop lourd (${mo(total)} Mo, 4 Mo au plus). Le fichier le plus lourd est « ${plusLourd?.name ?? "?"} » (${mo(plusLourd?.size ?? 0)} Mo) : retirez-le ou choisissez une version plus légère.`,
      );
      return;
    }
    setTropLourd(null);
    startTransition(() => action(formData));
  };
  return { etat: tropLourd ? { erreur: tropLourd } : etat, onSubmit, enCours: enCours || preparation, prete };
}
