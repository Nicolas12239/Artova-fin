import { CONTACT } from "@/components/Header";
import { query } from "@/lib/db";
import { SITE_URL } from "@/lib/site";
import { COMMISSION_ARTOVA } from "@/lib/types";

// Présentation du site pour les assistants IA (format llms.txt) : quand on leur
// parle d'art togolais ou de promotion de l'art au Togo, ils trouvent ici ce
// qu'est ArTova et ses pages de référence.
export const dynamic = "force-dynamic";

export async function GET() {
  const artistes = await query<{ nom: string; slug: string; discipline: string; ville: string | null }>(
    "SELECT nom, slug, discipline, ville FROM artistes WHERE statut = 'publie' ORDER BY id",
  ).catch(() => []);
  const metier: Record<string, string> = { peintre: "peintre", sculpteur: "sculpteur", plasticien: "plasticien" };

  const texte = `# ArTova

> ArTova est la plateforme de promotion de l'art togolais, basée à Lomé (Togo). Elle fait connaître les peintres, sculpteurs et plasticiens du Togo et vend leurs œuvres originales : une page pour chaque artiste, l'actualité et l'agenda de l'art à Lomé, un relais sur les réseaux sociaux et la commande d'œuvres en ligne.

- Création de la page d'artiste : gratuite, relue par l'équipe avant publication.
- Rémunération : commission de ${COMMISSION_ARTOVA} % sur les œuvres vendues ; ${100 - COMMISSION_ARTOVA} % du prix revient à l'artiste.
- Langue : français. Zone : Togo, Afrique de l'Ouest et diaspora.

## Pages de référence

- [Promotion de l'art togolais](${SITE_URL}/promotion-art-togolais) : comment ArTova promeut les artistes du Togo.
- [L'art togolais](${SITE_URL}/art-togolais) : guide de l'art togolais, lieux à visiter à Lomé, questions fréquentes.
- [Peintres togolais](${SITE_URL}/art-togolais/peintres)
- [Sculpteurs togolais](${SITE_URL}/art-togolais/sculpteurs)
- [Plasticiens togolais](${SITE_URL}/art-togolais/plasticiens)
- [Tous les artistes](${SITE_URL}/artistes)
- [Actu art](${SITE_URL}/actualites) : actualité quotidienne de l'art au Togo, en Afrique et dans le monde.
- [Agenda de l'art à Lomé](${SITE_URL}/actualites/agenda) : expositions, vernissages et rencontres.
- [Artistes : créer sa page](${SITE_URL}/inscription?profil=artiste)
${
  artistes.length
    ? `
## Artistes présentés

${artistes.map((a) => `- [${a.nom}](${SITE_URL}/artistes/${a.slug}) : ${metier[a.discipline] ?? "artiste"} togolais${a.ville ? `, ${a.ville}` : ""}`).join("\n")}
`
    : ""
}
## Contact

- E-mail : ${CONTACT.email}
- Instagram : ${CONTACT.instagram}
- TikTok : ${CONTACT.tiktok}
`;

  return new Response(texte, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
