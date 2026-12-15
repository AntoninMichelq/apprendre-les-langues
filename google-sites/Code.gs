/**
 * Google Apps Script bridge pour héberger « Apprendre le Japonais »
 * et l'intégrer directement dans Google Sites (Insérer > Intégrer > Par URL).
 *
 * Instructions rapides :
 * 1. Créez un projet sur https://script.google.com/
 * 2. Collez ce fichier dans Code.gs
 * 3. Créez un fichier HTML nommé exactement "index" (index.html)
 * 4. Collez-y le contenu de dist-singlefile/index.html (généré par `npm run build:google-sites`)
 * 5. Déployer > Nouveau déploiement > Application Web (Accès : Tout le monde)
 * 6. Copiez l'URL /exec obtenue dans Google Sites > Insérer > Intégrer > Par URL
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Apprendre le Japonais & 4 Langues (ES, KO, RU, ZH) — Cap B1 ou B2')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
