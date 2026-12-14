import Link from "next/link";
import { ArtistCard } from "@/components/Cards";
import { CONTACT } from "@/components/Header";
import { query } from "@/lib/db";
import { filAriane, metadonnees } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { COMMISSION_ARTOVA, type Artiste } from "@/lib/types";

// Page pilier « promotion de l'art » : répond aux recherches sur la promotion de
// l'art togolais et la visibilité des artistes du Togo. Tout ce qui est décrit ici
// existe sur le site (pages d'artistes, Actu art, agenda, réseaux, commandes).
export const metadata = metadonnees({
  titre: "Promotion de l'art togolais : faire connaître les artistes du Togo",
  description:
    "ArTova fait la promotion de l'art togolais : pages d'artistes, actualité et agenda de l'art à Lomé, réseaux sociaux et vente d'œuvres. Promouvoir les peintres, sculpteurs et plasticiens du Togo.",
  chemin: "/promotion-art-togolais",
});

export const dynamic = "force-dynamic";

const ACTIONS = [
  {
    titre: "Une page pour chaque artiste",
    texte:
      "Chaque peintre, sculpteur ou plasticien togolais dispose d'une page à son image : bannière, portrait, histoire, parcours, expositions et œuvres en grand format. Une adresse unique à partager avec les collectionneurs, la presse et les institutions.",
    lien: { href: "/artistes", texte: "Voir les artistes" },
  },
  {
    titre: "L'actualité de l'art, chaque jour",
    texte:
      "La rubrique Actu art suit l'art au Togo, en Afrique et dans le monde. Les artistes togolais cités dans l'actualité sont reliés à leur page ArTova : chaque article devient une porte d'entrée vers leur travail.",
    lien: { href: "/actualites", texte: "Lire Actu art" },
  },
  {
    titre: "L'agenda des expositions à Lomé",
    texte:
      "Expositions, vernissages et rencontres : l'agenda d'ArTova annonce les événements de l'art à Lomé pour que le public s'y rende et que les artistes soient vus.",
    lien: { href: "/actualites/agenda", texte: "Consulter l'agenda" },
  },
  {
    titre: "Les réseaux sociaux",
    texte:
      "ArTova relaie les artistes et leurs œuvres sur TikTok et Instagram, là où se découvre aujourd'hui l'art, au Togo comme dans la diaspora.",
    lien: { href: CONTACT.instagram, texte: "Suivre ArTova sur Instagram" },
  },
  {
    titre: "Vendre, pas seulement montrer",
    texte: `La promotion n'a de sens que si l'artiste vit de son art. Les collectionneurs commandent les œuvres sur ArTova, l'équipe met l'acheteur et l'artiste en relation pour la livraison et le règlement, et ${100 - COMMISSION_ARTOVA} % du prix revient à l'artiste.`,
    lien: { href: "/art-togolais", texte: "Découvrir l'art togolais" },
  },
];

const QUESTIONS = [
  {
    q: "Comment promouvoir l'art togolais ?",
    r: "Promouvoir l'art togolais, c'est rendre visibles les artistes du Togo et leurs œuvres auprès du public, des collectionneurs et des institutions : leur offrir une présence en ligne soignée, parler de leurs expositions, les relier à l'actualité et permettre l'achat de leurs œuvres. C'est ce que fait ArTova, depuis Lomé.",
  },
  {
    q: "Comment un artiste togolais peut-il se faire connaître ?",
    r: "En présentant son travail de façon professionnelle et en étant présent là où le public cherche l'art. Sur ArTova, un artiste crée gratuitement sa page (portrait, histoire, parcours, œuvres), qui est relue par l'équipe puis publiée et partagée. Ses œuvres deviennent visibles et commandables, et son actualité peut être relayée dans Actu art.",
  },
  {
    q: "Combien coûte la promotion d'un artiste sur ArTova ?",
    r: `La création de la page est gratuite. ArTova se rémunère uniquement par une commission de ${COMMISSION_ARTOVA} % sur les œuvres vendues via la plateforme : ${100 - COMMISSION_ARTOVA} % du prix reviennent à l'artiste.`,
  },
  {
    q: "Pourquoi promouvoir l'art du Togo ?",
    r: "Le Togo compte de nombreux peintres, sculpteurs et plasticiens dont le travail reste peu visible hors de leur atelier ou de leur ville. Les faire connaître, c'est soutenir leur métier, faire vivre la culture togolaise et permettre au public, au Togo comme à l'étranger, d'accéder à leurs œuvres.",
  },
  {
    q: "Galerie, institution ou média : comment travailler avec ArTova ?",
    r: `Écrivez à l'équipe ArTova (${CONTACT.email}) pour annoncer une exposition dans l'agenda, présenter des artistes ou monter un projet de promotion de l'art togolais.`,
  },
];

export default async function PagePromotionArtTogolais() {
  const artistes = await query<Artiste>(
    "SELECT * FROM artistes WHERE statut = 'publie' ORDER BY id DESC LIMIT 8",
  );

  const donneesStructurees = [
    filAriane([
      { nom: "Accueil", chemin: "/" },
      { nom: "Promotion de l'art togolais", chemin: "/promotion-art-togolais" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Promotion de l'art togolais",
      serviceType: "Promotion d'artistes et vente d'œuvres d'art",
      provider: { "@id": `${SITE_URL}/#organisation` },
      areaServed: [
        { "@type": "Country", name: "Togo" },
        { "@type": "Place", name: "Afrique de l'Ouest" },
      ],
      audience: { "@type": "Audience", audienceType: "Artistes peintres, sculpteurs et plasticiens du Togo" },
      url: `${SITE_URL}/promotion-art-togolais`,
      description:
        "Pages d'artistes, actualité et agenda de l'art à Lomé, relais sur les réseaux sociaux et vente d'œuvres pour faire connaître les artistes togolais.",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: QUESTIONS.map((x) => ({
        "@type": "Question",
        name: x.q,
        acceptedAnswer: { "@type": "Answer", text: x.r },
      })),
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donneesStructurees).replace(/</g, "\\u003c") }}
      />
      <header className="border-b-[5px] border-encre bg-craie">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 md:px-8 md:pt-14">
          <nav aria-label="Fil d'Ariane" className="font-condense text-[14px] font-semibold uppercase tracking-[0.08em] text-gris">
            <Link href="/" className="hover:text-encre">Accueil</Link> /{" "}
            <span className="text-encre">Promotion de l&apos;art togolais</span>
          </nav>
          <h1 className="mt-4 max-w-5xl font-condense text-[3rem] font-bold uppercase leading-[0.94] sm:text-6xl md:text-[5.5rem]">
            La promotion de l&apos;art togolais
          </h1>
          <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-encre/80">
            ArTova est née d&apos;une conviction : l&apos;art peut changer une vie et devenir un gagne-pain. Notre
            mission est de promouvoir l&apos;art du Togo, de faire connaître ses peintres, sculpteurs et plasticiens,
            et de mettre leurs œuvres entre les mains des collectionneurs, à Lomé comme partout ailleurs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/inscription?profil=artiste"
              className="border border-terracotta bg-terracotta px-5 py-3 font-condense text-base font-semibold uppercase tracking-[0.06em] text-craie transition-colors hover:bg-encre"
            >
              Artiste : créer ma page gratuitement
            </Link>
            <Link
              href="/artistes"
              className="border border-encre px-5 py-3 font-condense text-base font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-encre hover:text-craie"
            >
              Découvrir les artistes
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:px-8 md:py-20">
        <section aria-labelledby="comment" className="max-w-4xl">
          <h2 id="comment" className="border-t-[6px] border-encre pt-3 font-condense text-4xl font-bold uppercase leading-none md:text-5xl">
            Comment ArTova promeut les artistes du Togo
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-encre/80">
            Promouvoir un artiste, ce n&apos;est pas seulement publier une photo de ses œuvres. C&apos;est raconter
            son histoire, le rendre visible là où le public cherche l&apos;art, parler de ses expositions et permettre
            d&apos;acheter son travail. ArTova réunit ces cinq leviers en un seul endroit.
          </p>
          <ol className="mt-10 space-y-10">
            {ACTIONS.map((a, i) => (
              <li key={a.titre} className="grid gap-3 border-t border-fil pt-6 md:grid-cols-[80px_1fr]">
                <span className="font-display text-3xl text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-3xl leading-tight">{a.titre}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-encre/80">{a.texte}</p>
                  <a
                    href={a.lien.href}
                    {...(a.lien.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                    className="mt-3 inline-block font-condense text-base font-semibold uppercase tracking-[0.06em] underline underline-offset-4 hover:text-terracotta"
                  >
                    {a.lien.texte} →
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="artistes-promus" className="mt-20">
          <h2 id="artistes-promus" className="border-t-[6px] border-encre pt-3 font-condense text-4xl font-bold uppercase leading-none md:text-5xl">
            Des artistes togolais à découvrir
          </h2>
          {artistes.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {artistes.map((a) => (
                <ArtistCard key={a.id} artiste={a} />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-gris">Les premiers artistes arrivent bientôt.</p>
          )}
          <p className="mt-8 text-[16px] leading-relaxed text-encre/80">
            Parcourez aussi les{" "}
            <Link href="/art-togolais/peintres" className="underline underline-offset-4 hover:text-terracotta">peintres togolais</Link>, les{" "}
            <Link href="/art-togolais/sculpteurs" className="underline underline-offset-4 hover:text-terracotta">sculpteurs togolais</Link> et les{" "}
            <Link href="/art-togolais/plasticiens" className="underline underline-offset-4 hover:text-terracotta">plasticiens togolais</Link>, ou
            lisez notre guide de{" "}
            <Link href="/art-togolais" className="underline underline-offset-4 hover:text-terracotta">l&apos;art togolais</Link>.
          </p>
        </section>

        <section aria-labelledby="artistes-cta" className="mt-20 grid gap-8 bg-encre px-6 py-12 text-craie md:grid-cols-[1.2fr_1fr] md:px-12">
          <div>
            <h2 id="artistes-cta" className="font-display text-3xl leading-tight md:text-5xl">
              Vous êtes artiste au Togo ?
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-craie/80">
              Créez votre page en une dizaine de minutes : portrait, histoire, parcours et première œuvre. Elle est
              relue par l&apos;équipe, publiée, puis promue. La page est gratuite ; ArTova ne prend une commission de{" "}
              {COMMISSION_ARTOVA} % que lorsqu&apos;une œuvre est vendue.
            </p>
          </div>
          <div className="flex items-center md:justify-end">
            <Link
              href="/inscription?profil=artiste"
              className="bg-craie px-8 py-4 text-[12px] uppercase tracking-[0.18em] text-encre transition-colors hover:bg-panel"
            >
              Créer ma page d&apos;artiste ↗
            </Link>
          </div>
        </section>

        <section aria-labelledby="faq" className="mt-20 max-w-3xl">
          <h2 id="faq" className="border-t-[6px] border-encre pt-3 font-condense text-4xl font-bold uppercase leading-none md:text-5xl">
            Questions fréquentes
          </h2>
          <dl className="mt-8 divide-y divide-fil border-y border-fil">
            {QUESTIONS.map((x) => (
              <div key={x.q} className="py-6">
                <dt className="font-display text-2xl">{x.q}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-encre/80">{x.r}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
