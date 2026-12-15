# Déployer « Apprendre le Japonais » sur Google Sites (`sites.google.com`)

## Pourquoi passer par une URL intégrée (et non « Intégrer le code » brut) ?
Google Sites impose une limite stricte de taille et une sandbox sur les blocs *Intégrer le code* qui bloquent les applications React modernes. Pour obtenir l'application complète avec ses 5 langues (Japonais, Espagnol, Coréen, Russe, Chinois), l'audio et la sauvegarde de compte dans Google Sites, il faut utiliser **Insérer → Intégrer → Par URL**.

---

## Voie 1 : 100 % Google (Gratuit, sans hébergeur externe) via Google Apps Script

1. Générez le fichier HTML autonome unique :
   ```bash
   npm run build:google-sites
   ```
   Cela crée le fichier **`dist-singlefile/index.html`** contenant toute l'application React + Tailwind + données.
2. Ouvrez [https://script.google.com/](https://script.google.com/) et cliquez sur **Nouveau projet**.
3. Dans `Code.gs`, copiez le contenu de [`google-sites/Code.gs`](./google-sites/Code.gs) (contenant `HtmlService.XFrameOptionsMode.ALLOWALL` pour autoriser l'affichage dans Google Sites).
4. Cliquez sur `+` à côté de *Fichiers* → **HTML**, nommez le fichier exactement **`index`** (Google ajoute `.html`), supprimez son contenu par défaut et collez-y l'intégralité de `dist-singlefile/index.html`.
5. Cliquez sur **Déployer → Nouveau déploiement** :
   - Type : **Application Web**
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde** (ou uniquement votre organisation)
6. Copiez l'**URL de l'application Web** (`https://script.google.com/macros/s/.../exec`).
7. Dans **Google Sites** (`https://sites.google.com/`) :
   - Cliquez sur **Insérer → Intégrer → Par URL**
   - Collez l'URL `.../exec`
   - Étirez le bloc sur toute la largeur et ajustez la hauteur (~900 px) puis cliquez sur **Publier**.

---

## Voie 2 : En 1 clic via Netlify Drop ou Vercel (recommandée pour performances maximales)

1. Générez le build standard :
   ```bash
   npm run build
   ```
2. Glissez-déposez simplement le dossier **`dist/`** sur [https://app.netlify.com/drop](https://app.netlify.com/drop) (ou lancez `npx vercel --prod`).
3. Récupérez l'URL HTTPS générée (ex. `https://apprendre-le-japonais.netlify.app`).
4. Dans **Google Sites**, cliquez sur **Insérer → Intégrer → Par URL**, collez cette URL HTTPS, étirez la zone d'affichage et publiez !

> **Astuce sauvegarde sur Google Sites :** L'application embarque `safeStorage` (repli automatique si un navigateur bloque les cookies tiers dans l'iframe) et un **Code de synchronisation portable (`JPB2:...`)** dans le menu *Compte / Connexion* pour transférer votre compte et toute votre progression entre votre Google Site et votre navigateur local.
