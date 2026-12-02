// Section « demandes de devis » de la politique de confidentialité (accord de données Bobex 4.1).
// Version 2026-12-02-v4 (02/12 soir, demande Bobex) : preuve du consentement gardée 5 ans à compter de la demande
// (accord 4.1.2, au lieu de 6 ans en v3) ; copie complète inchangée (12 mois / 3 mois, accord 9.1).
// v3 : durées alignées sur l'accord 4.1.2 / 9.1, contact e-mail, sous-traitants = Cloudflare + Contabo
// seulement (Make et Google Sheets retirés du flux des leads Bobex le 02/12). v2 archivée (Make en secours, Google).
// Toute modification du texte = nouvelle VERSION ici + POLITIQUE_VERSION (DevisBobex) + archive versions/ (archiver.mjs).
// Kit commun : ~/leads-bruxelles/bobex/kit/ — ne pas éditer site par site.
// Seul endroit du site (avec la case de consentement) où le nom Bobex apparaît (contrat 11.5).

const T = {
  fr: {
    h: "Demandes de devis : transmission à Bobex.com NV",
    p: [
      "Quand vous remplissez notre formulaire de demande de devis et cochez la case d'accord, votre demande est transmise à Bobex.com NV (Belgique). Bobex.com NV la transmet ensuite à des professionnels de votre région pour que vous receviez des devis.",
      "Données transmises : prénom, nom, adresse (rue, numéro, code postal, commune), téléphone, adresse e-mail, type de travaux, vos réponses aux questions du formulaire et votre description.",
      "Base légale : votre consentement, donné en cochant la case (article 6.1.a du RGPD). Vous pouvez le retirer à tout moment en nous écrivant ; cela ne remet pas en cause l'envoi déjà fait.",
      "Bobex.com NV traite ensuite vos données comme responsable de traitement indépendant, selon sa propre politique de confidentialité. Un conseiller de Bobex peut vous téléphoner pour préciser votre demande.",
      "Offres promotionnelles : seulement si vous cochez la deuxième case, qui est facultative.",
      "Responsable du traitement pour la collecte : Ilias Dorhmi, entreprise individuelle HqDigital (BCE BE 1043.624.483). Contact vie privée : ilias300@outlook.be.",
      "Durées de conservation de ces demandes (elles remplacent toute autre durée indiquée sur cette page) : la copie complète de votre demande est effacée automatiquement 12 mois après sa réception, ou 3 mois après si elle n'a pas été transmise à Bobex.com NV. La preuve de votre accord (date et heure de notre serveur, page, texte exact de la case, version de cette politique, adresse IP, navigateur et numéro de dossier) est gardée 5 ans à compter de votre demande, durée convenue avec Bobex.com NV pour pouvoir prouver votre accord, puis effacée automatiquement.",
      "Nos sous-traitants pour ces demandes : Cloudflare, Inc. (hébergement du site et stockage de la sauvegarde chiffrée ; société américaine, certifiée au Data Privacy Framework UE–États-Unis) et Contabo GmbH (serveur qui garde la copie de votre demande et la preuve de votre accord, Allemagne). Aucun autre service ne reçoit votre demande. Destinataire : Bobex.com NV, responsable de traitement indépendant.",
      "Vos droits (accès, rectification, effacement, opposition, retrait de votre accord) : écrivez à ilias300@outlook.be ou passez par la page contact. Nous répondons dans un délai d'un mois et transmettons votre demande à Bobex.com NV quand elle la concerne. Vous pouvez aussi vous adresser à l'Autorité de protection des données (autoriteprotectiondonnees.be).",
      "Version de cette section : 2026-12-02-v4.",
    ],
    lien: "Politique de confidentialité de Bobex",
    url: "https://www.bobex.be/fr-be/protection-de-la-vie-privee/",
  },
  nl: {
    h: "Offerteaanvragen: doorgifte aan Bobex.com NV",
    p: [
      "Wanneer u ons offerteformulier invult en het akkoordvakje aanvinkt, wordt uw aanvraag doorgegeven aan Bobex.com NV (België). Bobex.com NV geeft ze daarna door aan vakmensen uit uw regio, zodat u offertes ontvangt.",
      "Doorgegeven gegevens: voornaam, naam, adres (straat, nummer, postcode, gemeente), telefoon, e-mailadres, soort werken, uw antwoorden op de vragen van het formulier en uw beschrijving.",
      "Rechtsgrond: uw toestemming, gegeven door het vakje aan te vinken (artikel 6.1.a AVG). U kunt ze altijd intrekken door ons te schrijven; dat doet geen afbreuk aan een reeds gedane doorgifte.",
      "Bobex.com NV verwerkt uw gegevens daarna als zelfstandige verwerkingsverantwoordelijke, volgens haar eigen privacybeleid. Een adviseur van Bobex kan u bellen om uw aanvraag te verduidelijken.",
      "Promotionele aanbiedingen: alleen als u het tweede, vrijblijvende vakje aanvinkt.",
      "Verwerkingsverantwoordelijke voor de inzameling: Ilias Dorhmi, eenmanszaak HqDigital (KBO BE 1043.624.483). Contact privacy: ilias300@outlook.be.",
      "Bewaartermijnen van deze aanvragen (ze vervangen elke andere termijn op deze pagina): de volledige kopie van uw aanvraag wordt automatisch gewist 12 maanden na ontvangst, of na 3 maanden als ze niet aan Bobex.com NV werd doorgegeven. Het bewijs van uw toestemming (datum en uur van onze server, pagina, exacte tekst van het vakje, versie van dit beleid, IP-adres, browser en dossiernummer) wordt 5 jaar vanaf uw aanvraag bewaard, de termijn die met Bobex.com NV is afgesproken om uw toestemming te kunnen bewijzen, en daarna automatisch gewist.",
      "Onze verwerkers voor deze aanvragen: Cloudflare, Inc. (hosting van de site en opslag van de versleutelde back-up; Amerikaans bedrijf, gecertificeerd onder het EU-VS Data Privacy Framework) en Contabo GmbH (server die de kopie van uw aanvraag en het bewijs van uw toestemming bewaart, Duitsland). Geen enkele andere dienst ontvangt uw aanvraag. Ontvanger: Bobex.com NV, zelfstandige verwerkingsverantwoordelijke.",
      "Uw rechten (inzage, verbetering, wissing, bezwaar, intrekking van uw toestemming): schrijf naar ilias300@outlook.be of gebruik de contactpagina. Wij antwoorden binnen een maand en geven uw verzoek door aan Bobex.com NV als het haar aanbelangt. U kunt ook terecht bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be).",
      "Versie van dit onderdeel: 2026-12-02-v4.",
    ],
    lien: "Privacybeleid van Bobex",
    url: "https://www.bobex.be/nl-be/privacybeleid/",
  },
};

export default function ViePriveeBobex({ locale }: { locale?: string }) {
  const t = locale === "nl" ? T.nl : T.fr;
  return (
    <section id="devis-bobex" style={{ margin: "2rem 0", fontSize: 18, lineHeight: 1.6, color: "#111827" }}>
      <h2 style={{ fontSize: 24, fontWeight: 800, margin: "0 0 .75rem" }}>{t.h}</h2>
      {t.p.map((x) => (
        <p key={x} style={{ margin: "0 0 .75rem" }}>{x}</p>
      ))}
      <p style={{ margin: 0 }}>
        <a href={t.url} target="_blank" rel="noopener" style={{ color: "#1d4ed8", textDecoration: "underline" }}>{t.lien}</a>
      </p>
    </section>
  );
}
