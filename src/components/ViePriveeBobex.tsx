// Section « demandes de devis » de la politique de confidentialité (accord de données Bobex 4.1, version 2026-12-02).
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
      "Nous gardons une copie de votre demande et la preuve de votre accord (date et heure, page, texte de la case, adresse IP) pendant 3 ans, pour pouvoir prouver votre accord. Nos sous-traitants pour ces demandes : Cloudflare, Inc. (hébergement du site ; société américaine, certifiée au Data Privacy Framework UE–États-Unis), Contabo GmbH (serveur relais qui garde la copie, Allemagne), Make (copie de secours, serveurs dans l'Union européenne) et Google Sheets (registre des demandes). Destinataire : Bobex.com NV, responsable de traitement indépendant.",
      "Vos droits (accès, rectification, effacement, opposition) : écrivez-nous via la page contact. Vous pouvez aussi vous adresser à l'Autorité de protection des données (autoriteprotectiondonnees.be).",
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
      "Wij bewaren een kopie van uw aanvraag en het bewijs van uw toestemming (datum en uur, pagina, tekst van het vakje, IP-adres) gedurende 3 jaar. Onze verwerkers voor deze aanvragen: Cloudflare, Inc. (hosting van de site; Amerikaans bedrijf, gecertificeerd onder het EU-VS Data Privacy Framework), Contabo GmbH (relaisserver die de kopie bewaart, Duitsland), Make (reservekopie, servers in de Europese Unie) en Google Sheets (register van de aanvragen). Ontvanger: Bobex.com NV, zelfstandige verwerkingsverantwoordelijke.",
      "Uw rechten (inzage, verbetering, wissing, bezwaar): schrijf ons via de contactpagina. U kunt ook terecht bij de Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be).",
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
