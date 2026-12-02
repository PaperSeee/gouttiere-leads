// Réglages du formulaire de devis pour ce site (02/12/2026). Besoins de l'étape 1 → catégorie (type.id) et réponses
// déjà connues (preset). Les autres fichiers du formulaire sont communs aux 11 sites : ~/leads-bruxelles/bobex/kit/.
export type Besoin = { id: string; fr: string; nl: string; typeId: string; preset?: Record<string, string[]> };
const CFG: { site: string; accent: string; besoins: Besoin[]; politiqueBobex: { fr: string; nl: string }; viePrivee: { fr: string; nl: string } } = {
  "site": "nettoyage-gouttieres-bruxelles.be",
  "accent": "#0369a1",
  "besoins": [
    {
      "id": "ponctuel",
      "fr": "Nettoyage ponctuel",
      "nl": "Eenmalige reiniging",
      "typeId": "100119",
      "preset": {
        "XML_extra_radio3": [
          "1"
        ]
      }
    },
    {
      "id": "regulier",
      "fr": "Entretien régulier (printemps, automne)",
      "nl": "Regelmatig onderhoud",
      "typeId": "100119",
      "preset": {
        "XML_extra_radio3": [
          "2"
        ]
      }
    },
    {
      "id": "conseil",
      "fr": "Je ne sais pas encore",
      "nl": "Ik weet het nog niet",
      "typeId": "100119",
      "preset": {
        "XML_extra_radio3": [
          "3"
        ]
      }
    }
  ],
  "politiqueBobex": {
    "fr": "https://www.bobex.be/fr-be/protection-de-la-vie-privee/",
    "nl": "https://www.bobex.be/nl-be/privacybeleid/"
  },
  "viePrivee": {
    "fr": "/mentions-legales",
    "nl": "/mentions-legales"
  }
};
export default CFG;
