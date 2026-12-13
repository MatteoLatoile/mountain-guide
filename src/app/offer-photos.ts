// Roc Altitude V12 — photos d'illustration par offre.
// Les photos personnalisées dans le dashboard restent prioritaires.
// Les photos ne prouvent pas le lieu ou le contenu réel des prestations.
export const defaultPhoto = "photo-1464822759023-fed622ff2c3b";

export const demoPhotos: Record<string, string> = {
  "offre-escalade-0": "photo-1744133756212-373c68db209e",
  "offre-escalade-1": "photo-1757481214854-a41213cf176a",
  "offre-escalade-2": "photo-1522163182402-834f871fd851",
  "offre-escalade-3": "photo-1523031399724-41be21913d75",
  "offre-canyoning-0": "photo-1769218440183-b8336566497e",
  "offre-canyoning-1": "photo-1725953207415-aa2436e45f6b",
  "offre-canyoning-2": "photo-1433086966358-54859d0ed716",
  "offre-via-ferrata-0": "photo-1556610117-882db3eea2df",
  "offre-via-ferrata-1": "photo-1545212586-f25d3631b77f",
  "offre-via-ferrata-2": "photo-1543688531-441b5e0d2004",
  "offre-voyages-0": "photo-1688169067922-9bb104127bc7",
  "offre-voyages-1": "photo-1500530855697-b586d89ba3ee",
  "offre-voyages-2": "photo-1692173583483-b75da3be2b05",
  "offre-portaledges-0": "photo-1496545672447-f699b503d270",
  "offre-portaledges-1": "photo-1684561041489-f025483ab47e",
  "offre-portaledges-2": "photo-1523335387670-8bae774781ab",
  "offre-entreprises-cse-0": "photo-1484264883846-eb04404af310",
  "offre-entreprises-cse-1": "photo-1545212585-1e7a37271ff2",
  "offre-entreprises-cse-2": "photo-1464822759023-fed622ff2c3b",
  "offre-evg-evjf-0": "photo-1551632811-561732d1e306",
  "offre-evg-evjf-1": "photo-1500534623283-312aade485b7",
  "offre-evg-evjf-2": "photo-1482192596544-9eb780fc7f66"
};

const categoryPhotos: Record<string, string[]> = {
  "escalade": [
    "photo-1744133756212-373c68db209e",
    "photo-1757481214854-a41213cf176a",
    "photo-1522163182402-834f871fd851",
    "photo-1523031399724-41be21913d75"
  ],
  "canyoning": [
    "photo-1769218440183-b8336566497e",
    "photo-1725953207415-aa2436e45f6b",
    "photo-1433086966358-54859d0ed716"
  ],
  "via-ferrata": [
    "photo-1556610117-882db3eea2df",
    "photo-1545212586-f25d3631b77f",
    "photo-1543688531-441b5e0d2004"
  ],
  "voyages": [
    "photo-1688169067922-9bb104127bc7",
    "photo-1500530855697-b586d89ba3ee",
    "photo-1692173583483-b75da3be2b05"
  ],
  "portaledges": [
    "photo-1496545672447-f699b503d270",
    "photo-1684561041489-f025483ab47e",
    "photo-1523335387670-8bae774781ab"
  ],
  "entreprises-cse": [
    "photo-1484264883846-eb04404af310",
    "photo-1545212585-1e7a37271ff2",
    "photo-1464822759023-fed622ff2c3b"
  ],
  "evg-evjf": [
    "photo-1551632811-561732d1e306",
    "photo-1500534623283-312aade485b7",
    "photo-1482192596544-9eb780fc7f66"
  ]
};

// Des panoramas dedies evitent de revoir la meme image en haut de chaque catalogue.
const banners: Record<string, string> = {
  "escalade": "photo-1472396961693-142e6e269027",
  "canyoning": "photo-1501785888041-af3ef285b470",
  "via-ferrata": "photo-1493246507139-91e8fad9978e",
  "voyages": "photo-1478512611414-50d132a6dcd3",
  "portaledges": "photo-1506905925346-21bda4d32df4",
  "entreprises-cse": "photo-1486911278844-a81c5267e227",
  "evg-evjf": "photo-1469474968028-56623f02e42e"
};
export function categoryBanner(category?: string): string {
  return banners[category || ""] || "photo-1464822759023-fed622ff2c3b";
}

type WithPhoto = { slug: string; category: string; image?: string; title?: string };

// Hash stable, sans hasard : les nouvelles fiches reçoivent une image
// de leur catégorie. Le client peut la remplacer depuis le dashboard.
function stableIndex(value: string, length: number): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (Math.imul(hash, 31) + value.charCodeAt(i)) | 0;
  }
  return (hash >>> 0) % length;
}

export function resolveOfferImage(offer: WithPhoto): string {
  const image = (offer.image || "").trim();
  // Ne pas modifier une image choisie explicitement par l'administrateur.
  if (image && image !== defaultPhoto) return image;
  const knownPhoto = demoPhotos[offer.slug];
  if (knownPhoto) return knownPhoto;
  const pool = categoryPhotos[offer.category] || Object.values(demoPhotos);
  return pool[stableIndex(offer.slug + (offer.title || ""), pool.length)];
}

export function offerGallery(offer: WithPhoto): string[] {
  const main = resolveOfferImage(offer);
  const pool = categoryPhotos[offer.category] || Object.values(demoPhotos);
  const start = stableIndex(offer.slug, pool.length);
  const rotated = pool.slice(start).concat(pool.slice(0, start));
  return Array.from(new Set([main, ...rotated])).slice(0, 3);
}