# Prompt pour Claude Code

Copie-colle le texte ci-dessous à Claude Code, dans le dossier de ton projet Next.js (ou un dossier vide). Place d'abord le dossier `design_handoff_happysoul_site/` à la racine du projet pour que Claude Code puisse lire le README et les références.

---

Tu vas implémenter le site vitrine **HappySoul Illustrate** (illustratrice au pointillé / stippling) en **Next.js (App Router) + React 18 + TypeScript strict**.

**Spécification complète** : lis `design_handoff_happysoul_site/README.md` en entier avant de commencer — il contient toutes les couleurs exactes, typographies, constantes d'animation, la physique des particules, les maths du parallax, et le contenu texte. Les fichiers dans `design_handoff_happysoul_site/design_references/*.dc.html` sont les **prototypes de référence** (source de vérité). Ce ne sont PAS du code à copier tel quel : c'est un format `.dc.html` interne (markup entre `<x-dc>`, logique dans `class Component extends DCLogic` avec `renderVals()`, trous `{{ x }}`). Traduis-les en composants React/TS idiomatiques — mais conserve **à 100 %** les valeurs, durées, easings et constantes. Chaque détail compte ; ne réinterprète rien.

**Périmètre — 4 pages + éléments partagés :**
1. **Accueil** — hero plein écran avec le titre « HappySoul / ILLUSTRATE » dessiné en **particules sur `<canvas>`** : échantillonnage du texte, micro-mouvement organique, interaction au curseur (effet « Tourbillon » par défaut, rayon 200px), animation d'apparition « Stylo » (points posés dans un ordre aléatoire), et **traînée de points** qui suit la souris (paramètres taille/fréquence/durée de vie). Puis sections aperçu galerie + bio + footer.
2. **Galerie** — grille filtrable (Tout/Portraits/Nature/Animaux/Commandes) + **volet latéral** coulissant au clic sur une œuvre (image + description) ; la grille se resserre. Les œuvres s'**inversent** (`filter:invert(1)`) en thème sombre, et une phrase d'astuce change selon le thème.
3. **À propos** — bio, « la technique » en 3 étapes, citation, CTA.
4. **Contact** — coordonnées + formulaire validé côté client (nom / email regex / message ≥ 10 car.) avec écran de confirmation.

**Éléments partagés sur les 4 pages :**
- **Bascule thème clair/sombre** persistée en `localStorage` (clé `hs-theme`), partagée entre pages, sans flash au chargement. Couleurs exactes : clair `#f4f3ef`/`#16150e`, sombre `#0a0a0b`/`#ecebe7`.
- **Nav** (logo Playfair + liens + bouton thème ; bouton traînée sur l'accueil uniquement, masqué ≤780px) avec **menu hamburger** ≤700px : les titres glissent depuis la droite (`.85s`) et apparaissent **un à un** (delays 0.12/0.30/0.48s), sans cadre, séparés par un filet **pointillé**.
- **Fond parallax « collines de points »** (composant `DotHills`) : 3 bandes de points fixées en bas, défilement latéral infini + parallax vertical au scroll, masque SVG en silhouette ondulée généré dynamiquement. Constantes exactes dans le README.

**Contraintes techniques :**
- Canvas + parallax = client-side only (`'use client'`, montés après hydratation, garde-fous `typeof window`). Gère le `devicePixelRatio` (cap à 2) sur les deux canvas.
- Tout repose sur `requestAnimationFrame` + Canvas 2D + CSS : **aucune lib d'animation tierce nécessaire**. Tu peux utiliser Tailwind ou CSS Modules à ta convenance, mais respecte les valeurs du README.
- Polices via `next/font/google` : Playfair Display, Cormorant Garamond, Archivo (+ Dancing Script & Anton seulement si tu exposes les variantes de titre).
- Nettoie proprement les listeners et les RAF au démontage. Ajoute le support `prefers-reduced-motion` (couper RAF + transitions).
- Aucune image fournie : utilise des emplacements/placeholders (`next/image`) avec les bons `aspect-ratio` (3/4 accueil, 4/5 galerie & portrait). Les images d'œuvres sont encre noire sur fond clair (l'inversion thème sombre s'en charge).
- Le formulaire n'envoie rien dans la maquette : laisse un point d'extension clair (Server Action ou route API) à la place de la confirmation simulée.

**Méthode :**
1. Setup projet + polices + provider de thème (anti-flash) + tokens couleurs.
2. Composant `DotHills`, validé isolément.
3. Layout partagé (nav + hamburger + footer + thème).
4. Accueil : canvas du titre d'abord (le plus délicat — suis pas à pas la section « LE TITRE EN PARTICULES » du README), puis la traînée, puis les sections.
5. Galerie, À propos, Contact.
6. Responsive (breakpoints 780/700px) + reduced-motion.
7. Branche images réelles + endpoint formulaire.

Commence par lire le README en entier, puis propose-moi une structure de fichiers/dossiers et la liste des composants avant de coder. Pose-moi toute question sur une valeur ambiguë plutôt que de deviner — l'objectif est une fidélité de 100 % à la maquette.
