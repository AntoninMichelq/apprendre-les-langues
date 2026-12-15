# Apprendre les Langues — Japonais, Espagnol, Coréen, Russe & Chinois

Application web d’apprentissage de langues 100 % francophone construite à partir des données et du cursus de [minato-jf.jp](https://minato-jf.jp/) (119 cours officiels analysés, 17 applications et 10 sites compagnons), enrichie d’un espace unifié pour l’**Espagnol**, le **Coréen**, le **Russe** et le **Chinois**.

## Liens en ligne

- **Site Google Sites** : [https://sites.google.com/view/apprendre-les-langues](https://sites.google.com/view/apprendre-les-langues)
- **Application GitHub Pages** : [https://antoninmichelq.github.io/apprendre-les-langues/](https://antoninmichelq.github.io/apprendre-les-langues/)
- **Dépôt GitHub** : [https://github.com/AntoninMichelq/apprendre-les-langues](https://github.com/AntoninMichelq/apprendre-les-langues)

## Fonctionnalités principales

- **Objectif modulable : `B1`, `B2` ou `Les deux (B1 et B2)`** — sélecteur instantané dans la barre supérieure, le tableau de bord, le calculateur de feuille de route et le profil compte.
- **5 langues dans un espace unique** :
  - **Japonais (`JA`)** : Labo Kana (92 kana + dakuten + yōon + tracé tactile), parcours structuré en 16 leçons A1 → B2 (Marugoto + passerelle JLPT N3 / N2), 100 Kanji & 162 mots en révision espacée SM-2, conjugueur 13 formes, lectures graduées et explorateur du catalogue Minato.
  - **Espagnol (`ES`)**, **Coréen (`KO`)**, **Russe (`RU`)**, **Chinois Mandarin (`ZH`)** : alphabet/tons, leçons A1 → B2, grammaire comparée, vocabulaire SM-2, lectures avec synthèse vocale Web Speech API et passerelles officielles (Instituto Cervantes, Online King Sejong Institute, Institut Pouchkine, ChinesePlus).
- **Comptes utilisateurs locaux & code de synchronisation `JPB2:`** : isolation de la progression par compte, hachage SHA-256 côté client et export/import JSON ou code portable.
- **Design System Bento Grid** : agencement asymétrique 8+4 colonnes, jetons CSS `@layer components` clair/sombre, échelle typographique `tabular-nums`, et monogrammes multi-écritures (`日`, `Ñ`, `한`, `Я`, `中`).

## Scripts

```bash
npm install
npm run dev                 # Serveur de développement (Vite)
npm run typecheck           # Vérification TypeScript stricte
npm run build               # Build production statique dans dist/
npm run build:google-sites  # Bundle autonome single-file (dist-singlefile/index.html)
node scripts/verify_app.mjs # Suite de vérifications automatisées
```

## Documentation incluse

- `MINATO_RAPPORT_COMPLET.md` — Synthèse de l’extraction de `minato-jf.jp`
- `DEPLOIEMENT_GOOGLE_SITES.md` — Guide d’hébergement via Google Apps Script (`google-sites/Code.gs`) et Google Sites
