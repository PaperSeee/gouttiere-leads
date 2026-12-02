// Questions Bobex par catégorie (02/12/2026) — reprises du fichier « Catégories et formulaires » de Bobex :
// nom de champ EXACT (3 conventions coexistent : XML_extra_radio2, XML_extraradio3…), valeur = numéro de la réponse.
// Libellés FR = ceux de Bobex ; NL = traduction pour l'affichage seulement (la valeur envoyée ne change pas).
// 2-3 questions par catégorie (consigne d'Ilias : formulaire le plus court possible). « def » = réponse cochée d'office
// quand Bobex propose « Je ne sais pas / conseillez-moi ». Fichier commun aux 11 sites : ne pas éditer site par site
// (source : ~/leads-bruxelles/bobex/kit/).
export type Choix = { v: string; fr: string; nl: string };
export type Question = { champ: string; multi?: boolean; fr: string; nl: string; choix: Choix[]; def?: string };

const quand3 = (a: string, b: string, c: string, an: string, bn: string, cn: string): Choix[] => [
  { v: "1", fr: a, nl: an }, { v: "2", fr: b, nl: bn }, { v: "3", fr: c, nl: cn },
];

export const QUESTIONS: Record<string, Question[]> = {
  // Traitement de l'humidité
  "11461": [
    { champ: "XML_extra_radio2", fr: "Quels problèmes d'humidité pouvez-vous reconnaître?", nl: "Welke vochtproblemen ziet u?", choix: [
      { v: "1", fr: "Taches d'humidité au bas du mur (jusqu'à 1m50 du sol rdc)", nl: "Vochtvlekken onderaan de muur (tot 1,5 m)" },
      { v: "2", fr: "Taches d'humidité en haut du mur (à plus de 1m50)", nl: "Vochtvlekken bovenaan de muur (hoger dan 1,5 m)" },
      { v: "3", fr: "Condensation sur les fenêtres", nl: "Condensatie op de ramen" },
      { v: "4", fr: "Moisissures sur les murs", nl: "Schimmel op de muren" },
      { v: "6", fr: "Mur de cave humide", nl: "Vochtige kelderwand" },
      { v: "8", fr: "Infiltration par le toit", nl: "Insijpeling via het dak" },
      { v: "9", fr: "Infiltration par la façade ou mur extérieur reste humide", nl: "Insijpeling via de gevel of buitenmuur" },
      { v: "10", fr: "Mérule, champignons, algues ou mousse", nl: "Huiszwam, schimmels, algen of mos" },
      { v: "11", fr: "Autre problème d'humidité", nl: "Ander vochtprobleem" },
    ] },
    { champ: "XML_extraradio3", fr: "Etes-vous propriétaire ou locataire du bâtiment à traiter contre l'humidité?", nl: "Bent u eigenaar of huurder?", choix: [
      { v: "1", fr: "Propriétaire", nl: "Eigenaar" },
      { v: "2", fr: "Locataire (mais j'ai l'autorisation du propriétaire pour effectuer les travaux)", nl: "Huurder (met toestemming van de eigenaar)" },
      { v: "3", fr: "Autre", nl: "Andere" },
    ] },
    { champ: "XML_extraradio4", fr: "Quand désirez-vous l'intervention d'un spécialiste en humidité?", nl: "Wanneer wenst u een specialist?", choix: [
      { v: "1", fr: "Le plus rapidement possible, si possible dans le mois", nl: "Zo snel mogelijk, liefst binnen de maand" },
      { v: "2", fr: "Dans un délai de 1 à 3 mois", nl: "Binnen 1 tot 3 maanden" },
      { v: "3", fr: "Dans un délai de 3 à 6 mois", nl: "Binnen 3 tot 6 maanden" },
      { v: "4", fr: "Dans un délai de 6 à 12 mois", nl: "Binnen 6 tot 12 maanden" },
    ] },
  ],
  // Travaux d'électricité (XML_extra_check = type de travaux : rempli par le besoin choisi à l'étape 1)
  "12009": [
    { champ: "XML_extra_check", multi: true, fr: "Quel type de travaux d'électricité recherchez-vous?", nl: "Welk soort elektriciteitswerken zoekt u?", choix: [
      { v: "1", fr: "Nouvelle installation électrique", nl: "Nieuwe elektrische installatie" },
      { v: "2", fr: "Renouveler une ancienne installation électrique", nl: "Oude installatie vernieuwen" },
      { v: "3", fr: "Domotique", nl: "Domotica" },
      { v: "4", fr: "Dépannage / travaux de réparation", nl: "Herstelling / depannage" },
      { v: "5", fr: "Autre", nl: "Andere" },
    ] },
    { champ: "XML_extra_check2", multi: true, fr: "Dans quelles pièces désirez-vous effectuer des travaux d'électricité?", nl: "In welke ruimtes?", choix: [
      { v: "1", fr: "Dans toute la maison (ou bâtiment)", nl: "In het hele huis (of gebouw)" },
      { v: "2", fr: "Cuisine", nl: "Keuken" },
      { v: "3", fr: "Salle de bain", nl: "Badkamer" },
      { v: "4", fr: "Pièce à vivre ou à manger", nl: "Woon- of eetkamer" },
      { v: "5", fr: "Chambre", nl: "Slaapkamer" },
      { v: "8", fr: "Cave / grenier / garage", nl: "Kelder / zolder / garage" },
      { v: "9", fr: "Autres pièces", nl: "Andere ruimtes" },
    ] },
    { champ: "XML_extraradio3", fr: "Quand désirez-vous que l'électricien débute les travaux?", nl: "Wanneer moet de elektricien beginnen?", choix: quand3("Le plus rapidement possible", "Dans 2 à 6 mois", "Dans 7 à 15 mois", "Zo snel mogelijk", "Binnen 2 tot 6 maanden", "Binnen 7 tot 15 maanden") },
  ],
  // Air conditionné
  "11386": [
    { champ: "XML_extra_radio", fr: "Dans combien de pièces souhaitez-vous installer l'air conditionné ?", nl: "In hoeveel kamers wilt u airco?", def: "5", choix: [
      { v: "1", fr: "Dans une pièce", nl: "In één kamer" }, { v: "2", fr: "Dans 2 pièces", nl: "In 2 kamers" },
      { v: "3", fr: "Dans 3 pièces", nl: "In 3 kamers" }, { v: "4", fr: "Dans 4 pièces ou plus", nl: "In 4 kamers of meer" },
      { v: "5", fr: "Je ne sais pas encore, conseillez-moi", nl: "Ik weet het nog niet, adviseer mij" },
    ] },
    { champ: "XML_extra_radio3", fr: "Quel type d'air conditionné souhaitez-vous ?", nl: "Welk type airco wilt u?", def: "4", choix: [
      { v: "1", fr: "Air conditionné monosplit (1 unité intérieure, 1 unité extérieure)", nl: "Monosplit (1 binnen-, 1 buitenunit)" },
      { v: "2", fr: "Air conditionné multisplit (plusieurs unités intérieures, 1 unité extérieure)", nl: "Multisplit (meerdere binnenunits, 1 buitenunit)" },
      { v: "3", fr: "Air conditionné mobile (1 unité intérieure)", nl: "Mobiele airco" },
      { v: "4", fr: "Je ne sais pas encore, conseillez-moi", nl: "Ik weet het nog niet, adviseer mij" },
    ] },
    { champ: "XML_extra_radio5", fr: "Quand souhaitez-vous que le système de climatisation soit installé ?", nl: "Wanneer moet de airco geplaatst worden?", choix: quand3("Le plus rapidement possible, sous les 3 mois", "Dans les 3 à 6 mois", "Dans les 6 à 12 mois", "Zo snel mogelijk, binnen 3 maanden", "Binnen 3 tot 6 maanden", "Binnen 6 tot 12 maanden") },
  ],
  // Bornes de recharge
  "100061": [
    { champ: "XML_extra_radio", fr: "Où souhaitez-vous installer une borne de recharge?", nl: "Waar wilt u een laadpaal?", choix: [
      { v: "1", fr: "À la maison", nl: "Thuis" }, { v: "2", fr: "Au bureau ou dans mon entreprise", nl: "Op kantoor of in mijn bedrijf" },
      { v: "3", fr: "Les deux (ou à un autre endroit)", nl: "Beide (of elders)" },
    ] },
    { champ: "XML_extra_radio4", fr: "Avez-vous déjà un véhicule électrique?", nl: "Heeft u al een elektrische wagen?", choix: [
      { v: "1", fr: "Oui, le véhicule a déjà été livré", nl: "Ja, al geleverd" },
      { v: "2", fr: "Le véhicule a été commandé, mais n'a pas encore été livré", nl: "Besteld, nog niet geleverd" },
      { v: "3", fr: "Non, pas encore commandé", nl: "Nee, nog niet besteld" },
    ] },
    { champ: "XML_extra_radio3", fr: "Quand souhaitez-vous installer la borne de recharge?", nl: "Wanneer wilt u de laadpaal plaatsen?", choix: quand3("Le plus rapidement possible", "Dans 2 à 6 mois", "Dans 6 à 12 mois", "Zo snel mogelijk", "Binnen 2 tot 6 maanden", "Binnen 6 tot 12 maanden") },
  ],
  // Chauffage central (XML_extra_radio = motif : rempli par le besoin choisi à l'étape 1)
  "30007": [
    { champ: "XML_extra_radio", fr: "Pourquoi désirez-vous recevoir des devis?", nl: "Waarvoor wilt u offertes?", choix: [
      { v: "1", fr: "Remplacer une chaudière existante", nl: "Bestaande ketel vervangen" }, { v: "2", fr: "Chaudière pour une nouvelle construction", nl: "Ketel voor nieuwbouw" },
      { v: "3", fr: "Réparation d'une chaudière", nl: "Herstelling van een ketel" }, { v: "4", fr: "Entretien d'une chaudière", nl: "Onderhoud van een ketel" },
    ] },
    { champ: "XML_extra_radio2", fr: "Il s'agit de quel type de chaudière?", nl: "Welk type ketel?", def: "3", choix: [
      { v: "1", fr: "Chaudière au gaz", nl: "Gasketel" }, { v: "2", fr: "Chaudière au mazout", nl: "Stookolieketel" },
      { v: "3", fr: "Autre solution / Je ne sais pas", nl: "Andere / Ik weet het niet" },
    ] },
    { champ: "XML_extra_radio3", fr: "Quand désirez-vous débuter l'installation ou effectuer les travaux?", nl: "Wanneer moeten de werken starten?", choix: [
      { v: "1", fr: "Le plus rapidement possible", nl: "Zo snel mogelijk" }, { v: "2", fr: "1 à 3 mois", nl: "1 tot 3 maanden" },
      { v: "3", fr: "Dans 3 à 6 mois", nl: "Binnen 3 tot 6 maanden" }, { v: "4", fr: "Dans 6 à 12 mois", nl: "Binnen 6 tot 12 maanden" },
    ] },
  ],
  // Chaudière à condensation (mêmes questions, sans « Je ne sais pas » pour le type)
  "11426": [
    { champ: "XML_extra_radio", fr: "Pourquoi désirez-vous recevoir des devis?", nl: "Waarvoor wilt u offertes?", choix: [
      { v: "1", fr: "Remplacer une chaudière existante", nl: "Bestaande ketel vervangen" }, { v: "2", fr: "Chaudière pour une nouvelle construction", nl: "Ketel voor nieuwbouw" },
      { v: "3", fr: "Réparation d'une chaudière", nl: "Herstelling van een ketel" }, { v: "4", fr: "Entretien d'une chaudière", nl: "Onderhoud van een ketel" },
    ] },
    { champ: "XML_extra_radio2", fr: "Il s'agit de quel type de chaudière?", nl: "Welk type ketel?", choix: [
      { v: "1", fr: "Chaudière au gaz", nl: "Gasketel" }, { v: "2", fr: "Chaudière au mazout", nl: "Stookolieketel" }, { v: "3", fr: "Autre solution", nl: "Andere oplossing" },
    ] },
    { champ: "XML_extra_radio3", fr: "Quand désirez-vous débuter l'installation ou effectuer les travaux?", nl: "Wanneer moeten de werken starten?", choix: [
      { v: "1", fr: "Le plus rapidement possible", nl: "Zo snel mogelijk" }, { v: "2", fr: "1 à 3 mois", nl: "1 tot 3 maanden" },
      { v: "3", fr: "Dans 3 à 6 mois", nl: "Binnen 3 tot 6 maanden" }, { v: "4", fr: "Dans 6 à 12 mois", nl: "Binnen 6 tot 12 maanden" },
    ] },
  ],
  // Nettoyage de gouttières
  "100119": [
    { champ: "XML_extra_radio", fr: "Combien de gouttières souhaitez-vous faire nettoyer ?", nl: "Hoeveel dakgoten?", choix: [
      { v: "1", fr: "1 à 4", nl: "1 tot 4" }, { v: "2", fr: "5 à 8", nl: "5 tot 8" }, { v: "3", fr: "Plus de 8", nl: "Meer dan 8" },
    ] },
    { champ: "XML_extra_radio2", fr: "Quel type d'habitation possédez-vous ?", nl: "Welk type woning?", choix: [
      { v: "1", fr: "Maison individuelle", nl: "Vrijstaande woning" }, { v: "2", fr: "Maison jumelée ou 3 façades", nl: "Halfopen bebouwing" },
      { v: "3", fr: "Maison mitoyenne ou 2 façades", nl: "Rijwoning" }, { v: "4", fr: "Appartement", nl: "Appartement" }, { v: "5", fr: "Autre", nl: "Andere" },
    ] },
    { champ: "XML_extra_radio4", fr: "Quand faut-il nettoyer les gouttières ?", nl: "Wanneer moeten de goten gereinigd worden?", choix: [
      { v: "1", fr: "Le plus rapidement possible, sous le mois", nl: "Zo snel mogelijk, binnen de maand" }, { v: "2", fr: "Dans un délai de 1 à 3 mois", nl: "Binnen 1 tot 3 maanden" },
    ] },
  ],
  // Vitrier
  "100102": [
    { champ: "XML_extra_radio", fr: "Quel type de vitrage souhaitez-vous ?", nl: "Welk type beglazing?", def: "4", choix: [
      { v: "1", fr: "Double vitrage à haut rendement (HR+/HR++) – Le choix le plus courant pour l'isolation", nl: "Hoogrendementsglas (HR+/HR++)" },
      { v: "2", fr: "Double vitrage (standard)", nl: "Dubbel glas (standaard)" }, { v: "3", fr: "Vitrage de contrôle solaire", nl: "Zonwerend glas" },
      { v: "4", fr: "Je ne sais pas, je souhaite des conseils", nl: "Ik weet het niet, ik wil advies" },
    ] },
    { champ: "XML_extra_radio2", fr: "De combien de vitrages s'agit-il ?", nl: "Om hoeveel ruiten gaat het?", choix: [
      { v: "1", fr: "1 - 2", nl: "1 - 2" }, { v: "2", fr: "3 - 4", nl: "3 - 4" }, { v: "3", fr: "5 - 9", nl: "5 - 9" }, { v: "4", fr: "10 - 15", nl: "10 - 15" }, { v: "5", fr: "Plus de 15", nl: "Meer dan 15" },
    ] },
    { champ: "XML_extra_radio4", fr: "Quel est le délai d'exécution souhaité ?", nl: "Gewenste termijn?", choix: quand3("Dès que possible", "Dans les 3 mois", "Dans les 6 mois", "Zo snel mogelijk", "Binnen 3 maanden", "Binnen 6 maanden") },
  ],
  // Débouchage (XML_extra_check = quoi : rempli par le besoin choisi à l'étape 1)
  "100085": [
    { champ: "XML_extra_check", multi: true, fr: "Qu'est-ce que vous aimeriez faire déboucher ?", nl: "Wat moet ontstopt worden?", choix: [
      { v: "1", fr: "Toilette", nl: "Toilet" }, { v: "2", fr: "Canalisation de cuisine (évier, lave-vaisselle, ...)", nl: "Keukenafvoer (gootsteen, vaatwas…)" },
      { v: "3", fr: "Canalisation de salle de bain (douche, lavabo, ...)", nl: "Badkamerafvoer (douche, lavabo…)" }, { v: "4", fr: "Chambre de visite ou sterput", nl: "Inspectieput of sterput" },
      { v: "5", fr: "Fosse septique", nl: "Septische put" }, { v: "6", fr: "Tuyau de descente pluviale ou gouttière", nl: "Regenpijp of dakgoot" },
      { v: "7", fr: "Curage ou entretien d'égouts", nl: "Rioolreiniging of -onderhoud" }, { v: "8", fr: "Autre type de débouchage ou conseillez-moi", nl: "Andere ontstopping of advies" },
    ] },
    { champ: "XML_extra_radio2", fr: "Quelle est l'urgence de ces travaux de débouchage ?", nl: "Hoe dringend is het?", choix: [
      { v: "1", fr: "Urgent, dès que possible", nl: "Dringend, zo snel mogelijk" }, { v: "2", fr: "Dans un délai de 2 semaines à un mois", nl: "Binnen 2 weken tot een maand" },
      { v: "3", fr: "Dans un délai de 3 mois", nl: "Binnen 3 maanden" },
    ] },
  ],
  // Vide maison (XML_extra_check = service : rempli par le besoin choisi à l'étape 1)
  "100036": [
    { champ: "XML_extra_check", multi: true, fr: "Quel type de service recherchez-vous ?", nl: "Welke dienst zoekt u?", choix: [
      { v: "1", fr: "Vide maison / appartement complet", nl: "Volledige woning / appartement leegmaken" },
      { v: "2", fr: "Désencombrement de certaines pièces", nl: "Enkele kamers ontruimen" }, { v: "3", fr: "Vide grenier / vide cave", nl: "Zolder / kelder leegmaken" },
    ] },
    { champ: "XML_extra_radio", fr: "De quel type d'habitation ou de bâtiment s'agit-il?", nl: "Welk type woning of gebouw?", choix: [
      { v: "1", fr: "Maison", nl: "Huis" }, { v: "2", fr: "Appartement", nl: "Appartement" }, { v: "3", fr: "Entreprise", nl: "Bedrijf" }, { v: "4", fr: "Autre", nl: "Andere" },
    ] },
    { champ: "XML_extra_radio2", fr: "Quand le vide maison doit-il avoir lieu ?", nl: "Wanneer moet de ontruiming gebeuren?", choix: quand3("Le plus rapidement possible", "Dans les 3 mois", "Dans les 6 mois", "Zo snel mogelijk", "Binnen 3 maanden", "Binnen 6 maanden") },
  ],
  // Serrurier (XML_extra_check = service : rempli par le besoin choisi à l'étape 1)
  "100049": [
    { champ: "XML_extra_check", multi: true, fr: "Quel service attendez-vous de la part du serrurier ?", nl: "Welke dienst verwacht u van de slotenmaker?", choix: [
      { v: "1", fr: "Intervention d'urgence", nl: "Dringende interventie" }, { v: "2", fr: "Placer ou remplacer des serrures", nl: "Sloten plaatsen of vervangen" },
      { v: "3", fr: "Installer ou réparer de portes sécurisées", nl: "Veiligheidsdeuren plaatsen of herstellen" },
      { v: "4", fr: "Sécuriser ou contrôler l'accès au bâtiment", nl: "Toegang beveiligen of controleren" }, { v: "5", fr: "Autre", nl: "Andere" },
    ] },
    { champ: "XML_extra_radio2", fr: "Quand le serrurier peut-il passer ?", nl: "Wanneer mag de slotenmaker langskomen?", choix: quand3("Dès que possible", "Dans le mois", "Dans les 6 mois", "Zo snel mogelijk", "Binnen de maand", "Binnen 6 maanden") },
  ],
  // Contrôle citerne à mazout
  "100016": [
    { champ: "XML_extra_radio", fr: "Quelle est la taille de votre citerne à mazout?", nl: "Hoe groot is uw stookolietank?", def: "4", choix: [
      { v: "1", fr: "3.000 litres (ou moins)", nl: "3.000 liter (of minder)" }, { v: "2", fr: "Entre 3.000 et 6.000 litres", nl: "Tussen 3.000 en 6.000 liter" },
      { v: "3", fr: "Plus de 6.000 litres", nl: "Meer dan 6.000 liter" }, { v: "4", fr: "Je ne sais pas, ou pas d'application", nl: "Ik weet het niet" },
    ] },
    { champ: "XML_extra_radio2", fr: "Où se trouve votre citerne à mazout?", nl: "Waar ligt uw tank?", choix: [
      { v: "1", fr: "Citerne à mazout en surface", nl: "Bovengrondse tank" }, { v: "2", fr: "Citerne à mazout souterraine", nl: "Ondergrondse tank" },
    ] },
    { champ: "XML_extra_radio3", fr: "Quand désirez vous faire effectuer le contrôle ou la certification?", nl: "Wanneer wilt u de keuring?", choix: quand3("Le plus rapidement possible, sous le mois", "Dans 1 à 3 mois", "Dans 4 à 6 mois", "Zo snel mogelijk, binnen de maand", "Binnen 1 tot 3 maanden", "Binnen 4 tot 6 maanden") },
  ],
  // Enlèvement citerne à mazout
  "100044": [
    { champ: "XML_extra_radio", fr: "Où se trouve votre citerne à mazout?", nl: "Waar ligt uw tank?", choix: [
      { v: "1", fr: "Citerne à mazout entérée", nl: "Ingegraven tank" }, { v: "2", fr: "Citerne à mazout aérienne", nl: "Bovengrondse tank" },
    ] },
    { champ: "XML_extra_radio2", fr: "Quel type d'assainissement désirez-vous?", nl: "Welke sanering wenst u?", def: "4", choix: [
      { v: "1", fr: "Nettoyage uniquement", nl: "Enkel reinigen" }, { v: "2", fr: "Nettoyage + enlèvement du réservoir", nl: "Reinigen + tank verwijderen" },
      { v: "3", fr: "Nettoyage + remplissage (avec mousse ou sable)", nl: "Reinigen + opvullen (schuim of zand)" }, { v: "4", fr: "Autre / Je ne sais pas / Me conseiller", nl: "Andere / Ik weet het niet / Adviseer mij" },
    ] },
    { champ: "XML_extra_radio3", fr: "Quand voulez-vous assainir la citerne?", nl: "Wanneer wilt u de tank saneren?", choix: quand3("Dès que possible", "Dans un délai de 2 à 4 mois", "Dans un délai de 5 à 7 mois", "Zo snel mogelijk", "Binnen 2 tot 4 maanden", "Binnen 5 tot 7 maanden") },
  ],
  // Citerne de gaz
  "100039": [
    { champ: "XML_extra_radio", fr: "Désirez-vous une nouvelle installation ou un remplacement?", nl: "Nieuwe installatie of vervanging?", choix: [
      { v: "1", fr: "Nouvelle installation citerne de gaz", nl: "Nieuwe gastank" }, { v: "2", fr: "Remplacer une citerne de gaz existante", nl: "Bestaande gastank vervangen" },
    ] },
    { champ: "XML_extra_radio2", fr: "Où voulez-vous installer votre citerne de gaz?", nl: "Waar wilt u de gastank?", def: "3", choix: [
      { v: "1", fr: "Citerne enterrée", nl: "Ingegraven tank" }, { v: "2", fr: "Citerne apparente", nl: "Bovengrondse tank" }, { v: "3", fr: "Je ne sais pas / Conseillez-moi", nl: "Ik weet het niet / Adviseer mij" },
    ] },
    { champ: "XML_extra_radio3", fr: "A quel moment préférez-vous faire rendez-vous avec un conseiller?", nl: "Wanneer past een afspraak met een adviseur?", choix: [
      { v: "1", fr: "09:00-12:30h", nl: "09:00-12:30 u" }, { v: "2", fr: "12:30-17:00h", nl: "12:30-17:00 u" }, { v: "3", fr: "Après 17:00h", nl: "Na 17:00 u" }, { v: "4", fr: "Autre moment, à convenir", nl: "Ander moment, af te spreken" },
    ] },
  ],
};
