# Handoff — Site HappySoul Illustrate (Next.js / React / TypeScript)

## Vue d'ensemble

Site vitrine pour **HappySoul**, illustratrice au pointillé (stippling). Quatre pages :

1. **Accueil** — hero plein écran avec le titre « HappySoul / ILLUSTRATE » dessiné en **particules sur `<canvas>`** (chaque lettre est un nuage de points). Les points réagissent au curseur, apparaissent avec une animation au chargement, et une **traînée de points** suit la souris.
2. **Galerie** — grille d'œuvres filtrable + **volet latéral** coulissant au clic sur une œuvre.
3. **À propos** — page éditoriale (bio, technique en 3 étapes, citation).
4. **Contact** — coordonnées + formulaire validé côté client.

Toutes les pages partagent : une **barre de navigation** (logo + liens + bouton thème + hamburger mobile), un **fond animé en collines de points avec parallax** (composant `DotHills`), une **bascule de thème clair/sombre** persistée, et un **pied de page**.

---

## ⚠️ À propos des fichiers de ce bundle

Les fichiers dans `design_references/` sont des **références de design réalisées en HTML** (`.dc.html`). Ce sont des prototypes qui montrent l'apparence et le comportement voulus — **pas du code de production à copier tel quel**.

> **Note sur le format `.dc.html`** : ces fichiers utilisent un mini-framework interne. Le markup vit entre `<x-dc>…</x-dc>`, la logique dans une classe `class Component extends DCLogic { … }` avec un `renderVals()` qui expose les valeurs au template, et `{{ maValeur }}` sont des trous interpolés. `componentDidMount`, `state`, `setState`, `React.createRef()` se comportent comme un composant React classique. **Mentalement, traduisez `renderVals()` → le corps d'un composant React, et `{{ x }}` → `{x}`.** Toute la logique JS (physique des particules, maths du parallax, validation) est du **JavaScript standard directement transposable en TypeScript**.

La mission : **recréer fidèlement ces designs dans une app Next.js / React / TypeScript**, à **100 % d'identité visuelle et comportementale**. Chaque détail compte (couleurs exactes, durées, easings, constantes de physique). Toutes les valeurs nécessaires sont dans ce README ; les fichiers de référence sont la source de vérité en cas de doute.

## Fidélité

**Haute fidélité (hifi).** Couleurs, typographies, espacements, animations et interactions sont définitifs. Reproduire au pixel près et au comportement près. Ne pas « améliorer » ou réinterpréter.

---

## Spécifications techniques cibles

- **Next.js** (App Router recommandé) + **React 18** + **TypeScript strict**.
- Les animations canvas et parallax doivent tourner **client-side** uniquement → composants `'use client'`, montés après hydratation. Garde-fous `typeof window !== 'undefined'`.
- Pas de dépendance d'animation tierce nécessaire (tout est `requestAnimationFrame` + Canvas 2D + CSS). Vous pouvez utiliser Tailwind, CSS Modules ou styled-components — les valeurs ci-dessous sont les mêmes quel que soit le choix.
- Le `<canvas>` du titre et la traînée doivent gérer le **devicePixelRatio** (voir plus bas).
- Respecter `prefers-reduced-motion` : c'est une **amélioration recommandée** (couper les animations RAF et les transitions) — non présente dans la maquette mais souhaitable en production.

---

## Design tokens

### Couleurs (exactes)

| Token | Thème clair | Thème sombre |
|---|---|---|
| `bg` (fond) | `#f4f3ef` | `#0a0a0b` |
| `fg` (texte/encre) | `#16150e` | `#ecebe7` |
| Collines — avant (`hf`) | `#d0cec6` | `#4f4f58` |
| Collines — milieu (`hm`) | `#b6b4ab` | `#313137` |
| Collines — arrière (`hb`) | `#9b998f` | `#1f1f24` |
| Rouge erreur (formulaire) | `#c0563f` | `#c0563f` |

> Les particules du titre et la traînée sont peintes avec `fg` (encre). En galerie, les œuvres sont en **encre noire sur fond clair**, et **inversées via `filter: invert(1)`** en thème sombre (encre blanche sur fond noir).

Bordures/séparateurs : `color-mix(in srgb, currentColor X%, transparent)` — pourcentages utilisés : 12 % (bord nav), 14 % (bord volet), 16 % (bord footer), 18 % (séparateur galerie), 35 %/40 % (champs de formulaire), 38 % (pointillés du menu mobile).

Transition de thème sur le conteneur racine : `background .7s ease, color .7s ease`.

### Typographie

Polices Google Fonts (charger avec `next/font/google` idéalement) :

- **Playfair Display** — poids 500/700/900. Titres, logo, noms d'œuvres. (`'Playfair Display', serif`)
- **Cormorant Garamond** — 400/600 + **italic 500**. Slogans, citations, textes éditoriaux. (`'Cormorant Garamond', serif`)
- **Archivo** — 400/500/600. Texte courant, UI, labels, formulaire. (`'Archivo', system-ui, sans-serif`) — **police par défaut du `<body>`**.
- **Dancing Script** — 700. *Uniquement* pour l'option de titre « Script » du canvas (voir tweak `titleFont`).
- **Anton** — 400. *Uniquement* pour l'option de titre « Sans » du canvas.

Échelle de type récurrente :
- Logo nav : Playfair 700, 21px, letter-spacing .02em (18px sous 780px).
- Liens nav : 12px, uppercase, letter-spacing .18em, opacity .65 (actif : opacity 1 + `border-bottom:1px solid`).
- Titres de page H1 : Playfair 700, `clamp(44px, 7vw, 82px)`, line-height ~1.02.
- H2 sections : Playfair 700, `clamp(34px,5vw,56px)` (galerie accueil) / `clamp(26px,4vw,40px)`.
- Slogans/citations : Cormorant Garamond italic, 22–38px.
- Labels/eyebrows : 11–12px, uppercase, letter-spacing .2em–.32em, opacity .5.
- Corps de texte : 14–17px, line-height 1.7–1.8, opacity .72–.8.

### Rayons & formes

- Boutons pilule : `border-radius: 40px`.
- Boutons ronds nav (thème/traînée) : 38px × 38px, `border-radius:50%`, `border:1px solid currentColor`.
- Cartes/œuvres : `border-radius: 4px`.
- Volet galerie / encarts : 4–6px.

### Espacements clés

- Padding nav : `28px 40px` (accueil, absolue) / `22px 40px` (sous-pages, fixed). Mobile : 16–18px 20–22px.
- `<main>` sous-pages : `max-width` 1080px (À propos, Contact) ou 1240px (Galerie), `padding-top:104px` (compense la nav fixed), 88px sous 780px.
- Footer : `padding:30px 40px`.

---

## Comportements globaux (toutes les pages)

### Thème clair/sombre

- État `dark: boolean`, initialisé depuis `localStorage.getItem('hs-theme') === 'dark'`.
- Bouton rond dans la nav (icône : cercle moitié plein via `linear-gradient(90deg,currentColor 0 50%,transparent 50% 100%)`).
- Au toggle : inverse `dark`, persiste `localStorage.setItem('hs-theme', dark ? 'dark' : 'light')`.
- **Le thème est partagé entre toutes les pages** via localStorage. En Next, exposez-le via un Context/provider lu au montage (et évitez le flash : lire le localStorage avant le premier paint, ex. script inline ou `useLayoutEffect`).

### Navigation + menu hamburger

- Desktop (> 700px) : logo à gauche ; à droite, liens (Galerie / À propos / Contact) + bouton traînée (accueil seulement) + bouton thème.
- La page courante a son lien à `opacity:1` avec `border-bottom:1px solid currentColor; padding-bottom:3px`.
- **≤ 700px** : les liens se replient derrière une **icône hamburger** (3 traits SVG, fins, `stroke-width:1.5`, sans cadre). Au clic (`menuOpen` state) :
  - Le conteneur `.nav-links` devient `position:absolute; top:calc(100% + 16px); right:0`, colonne, aligné à droite, **fond transparent, sans cadre ni ombre**.
  - Glissée d'ensemble : `animation: hsMenuSlide .85s cubic-bezier(.22,1,.36,1) both` où `hsMenuSlide { from{translateX(34px)} to{translateX(0)} }`.
  - Chaque lien apparaît **un à un** : `animation: hsMenuItem .6s cubic-bezier(.22,1,.36,1) both` (`hsMenuItem { from{opacity:0; translateX(18px)} to{opacity:.8; translateX(0)} }`), avec `animation-delay` 0.12s / 0.30s / 0.48s pour les liens 1/2/3.
  - Séparateur entre liens : `border-bottom:1px dotted color-mix(in srgb, var(--hs-fg) 38%, transparent)`, sauf le dernier. Padding `11px 2px`, font 13px, letter-spacing .16em.
- Le bouton traînée est masqué ≤ 780px (`.trail-btn { display:none }`) — pas de souris au tactile.
- **CSS variables requises** : le conteneur racine pose `--hs-bg` et `--hs-fg` (= bg/fg du thème courant), utilisées par les séparateurs pointillés du menu.

### Fond animé « collines de points » (composant `DotHills`)

Trois bandes de points en bas de l'écran, `position:fixed; bottom:0`, empilées (la plus haute derrière), donnant un parallax de collines. **C'est un composant partagé monté sur les 4 pages** (sur l'accueil il est intégré dans la page ; ailleurs via `<DotHills dark={dark} />`).

Structure : 3 `<div>` `position:absolute; left:0; right:0; bottom:0`, hauteurs `36vh` (arrière/back), `28vh` (milieu/mid), `21vh` (avant/front). Chaque div :

- **Texture de points** : deux `radial-gradient(circle, currentColor 1.5px, transparent 2.1px)` superposés, `background-size:6px 6px, 6px 6px`, `background-position:0 0, 3px 3px` (le 2e décalé de 3px → trame de points dense). La couleur du point = `currentColor` (voir couleurs collines par thème), fond = `bg`.
- **Masque en colline** : un `mask-image` SVG généré dynamiquement (silhouette ondulée). Voir l'algorithme `_waveMask` ci-dessous. `mask-repeat:repeat-x`, `mask-size: P px 100%`.

**Constantes des 3 bandes** (objet `{P, base, a1, k1, a2, k2, ph, sx, par}`), dans l'ordre front, mid, back :

```
front : P=522, base=54, a1=9,  k1=1, a2=5, k2=2, ph=0.6, sx=17,  par=0.13
mid   : P=678, base=42, a1=13, k1=1, a2=6, k2=2, ph=2.1, sx=10,  par=0.08
back  : P=858, base=30, a1=16, k1=1, a2=7, k2=3, ph=4.0, sx=5.5, par=0.045
```

- `P` = période du motif en px (multiple de 6 → raccord sans couture). `base/a1/k1/a2/k2/ph` paramètrent la silhouette. `sx` = vitesse de défilement latéral (px/s). `par` = facteur de parallax vertical au scroll.

**Génération du masque (`_waveMask`)** — produit un path SVG `viewBox 0 0 P 100`, échantillonné tous les 6px :

```
y(x) = base − a1·sin(2π·k1·x/P) − a2·sin(2π·k2·x/P + ph)
```
Le path part de `(0, y0)`, suit chaque `(x, y(x))`, puis `L P,100 L 0,100 Z` (remplit vers le bas). Encodé en data-URI `fill:#000` et appliqué en `mask-image`.

**Boucle d'animation (`requestAnimationFrame`)** — pour chaque bande, à chaque frame :
```
t  = performance.now() * 0.001
off = (t * sx) % P                       // défilement latéral infini
py  = scrollY * par                       // parallax vertical au scroll
backgroundPosition = `${-off}px ${py}px, ${-off+3}px ${py+3}px`   // les 2 couches de points
maskPosition       = `${-off}px 100%`     // la silhouette défile avec
```
`scrollY` est mis à jour via un listener `scroll` passif. Le masque est (re)construit au montage et quand `dark` change (couleurs réappliquées).

> En React/TS : un composant `DotHills` `'use client'` avec 3 `useRef<HTMLDivElement>`, un `useEffect` qui construit les masques + lance la boucle RAF + écoute le scroll, et un cleanup qui `cancelAnimationFrame` + retire le listener. La prop `dark` recolore les bandes.

---

## Écran 1 — Accueil (`HappySoul Illustrate.dc.html`)

### Structure
1. Fond `DotHills` (intégré, `position:fixed`, z-index 0).
2. Canvas **traînée** plein écran `position:fixed; inset:0; z-index:15; pointer-events:none`.
3. Nav `position:absolute; top:0; z-index:20; pointer-events:none` (les éléments cliquables remettent `pointer-events:auto`).
4. Hero `<section>` `height:100vh`, contenant le **canvas du titre** (`position:absolute; inset:0; z-index:1`) + le bloc texte centré (z-index 3) + l'indicateur « Défiler ».
5. Section « Galerie » (aperçu 3 œuvres), section « L'artiste » (citation + CTA), footer.

### Bloc texte du hero (centré, `left:50%; top:60%`)
- Slogan : Cormorant Garamond italic 24px, opacity .82 — « Des milliers de points, une seule âme. »
- Sous-titre : 12px uppercase, letter-spacing .32em, opacity .5 — « Illustration au pointillé · fait main ».
- CTA pilule « Découvrir la galerie » → `Galerie` : `padding:14px 34px; border:1px solid currentColor; border-radius:40px`, 12px uppercase letter-spacing .2em. **Hover** : `background:fg; color:bg` (transition `background .35s ease, color .35s ease`).

### Indicateur « Défiler »
Trait vertical 1px × 46px qui se remplit/vide : `@keyframes hs-scroll` (scaleY 0→1→0 en changeant transform-origin top↔bottom), `2.4s ease-in-out infinite`. Masqué si `max-height:640px`.

### LE TITRE EN PARTICULES (cœur du site)

Un `<canvas>` rempli de particules formant « HappySoul » (gros) + « I L L U S T R A T E » (petit, espacé) dessous.

**Mise en place du canvas (`_setup`)**
- Dimensionner selon le parent : `w, h = rect du parent`. `dpr = min(devicePixelRatio, 2)`. `canvas.width = w*dpr`, idem hauteur, puis `ctx.setTransform(dpr,0,0,dpr,0,0)`.
- Idem pour le canvas de traînée mais en **taille fenêtre** (`innerWidth/innerHeight`).
- Recalcul au resize (debounce 160ms) et au changement de tweak pertinent.

**Échantillonnage des cibles (`_buildParticles` + `_sampleTargets`)**
1. Canvas offscreen même taille. Texte blanc, `textAlign:center`, `textBaseline:middle`.
2. Taille de police : `big = min(w*0.115, h*0.24, 178)`, `small = big*0.30`. Police selon le tweak `titleFont` (voir `_fontFor`).
3. Dessiner « HappySoul » à `(w/2, h*0.40)` puis « I L L U S T R A T E » à `(w/2, cy + big*0.62)` (avec letter-spacing propre à la police).
4. Lire `getImageData`. Un pixel est « encre » si `alpha > 130`.
5. Échantillonner tous les `step` px où `step = max(2, round(density))` (tweak `density`, défaut 2). La **disposition** (tweak `dotLayout`) change la façon de générer les points cibles :
   - **Grille** (défaut maquette = « Contour ») : grille régulière + léger jitter `(rand-0.5)*step*1.5`.
   - **Trame** (comics/manga) : grille parfaitement alignée, sans jitter.
   - **Dispersé** : semis aléatoire (rejet : tire des points au hasard, garde ceux sur l'encre) → rendu stippling main.
   - **Contour** : détecte les bords (un voisin n'est pas de l'encre) → 2 points par pixel de bord ; intérieur clairsemé (30 %). **C'est la valeur par défaut.**

**Modèle d'une particule**
```
{ x, y, vx, vy,            // position & vitesse courantes
  tx, ty,                  // cible (point d'encre)
  s: 0.75..2.25,           // taille
  al: 0.4..1.0,            // alpha de base (style « Encre »)
  ph, ph2: 0..2π,          // phases du micro-mouvement
  amp: 0.6..2.0,           // amplitude du micro-mouvement
  spd: 0.5..1.4,           // vitesse du micro-mouvement
  x0, y0, delay, fade, reveal }   // état d'apparition
```
Les particules existantes sont **réutilisées** lors d'un re-setup (resize/tweak) pour la continuité.

**Boucle (`_loop`, RAF) — pour chaque particule :**
1. Si `since < delay` (apparition pas commencée) : reste à `(x0,y0)`, `reveal=0`, skip.
2. `reveal = fade>1 ? min(1,(since−delay)/fade) : 1`.
3. **Interaction curseur** dans un rayon `R` (tweak `repel`, défaut 200, plage 1–200px), `d2 = dx²+dy²` avec `(dx,dy)=particule−souris`. Si `d2 < R²` et effet ≠ « Aucun », `f=(R−d)/R`, `(ux,uy)=(dx,dy)/d` :
   - **Repousser** : `vx += ux·f·5.5; vy += uy·f·5.5`.
   - **Attirer** : `vx −= ux·f·4.2; vy −= uy·f·4.2`.
   - **Tourbillon** (défaut) : `vx += −uy·f·5.5 + ux·f·1.2; vy += ux·f·5.5 + uy·f·1.2`.
   - **Dispersion** : `vx += ux·f·9 + (rand−0.5)·f·7` (idem vy).
4. **Micro-mouvement organique** + rappel élastique vers la cible :
   ```
   ox = sin(t·spd + ph)·amp ;  oy = cos(t·spd·0.85 + ph2)·amp
   vx += ((tx+ox) − x) · 0.022 ;  vy += ((ty+oy) − y) · 0.022
   vx *= 0.84 ; vy *= 0.84       // friction
   x += vx ; y += vy
   ```
5. **Dessin** selon le tweak `dotStyle` (couleur = `fg`) :
   - **Carré** : `fillRect(x, y, s, s)`.
   - **Rond** : cercles `r = 0.95 + s·0.18`, un seul `beginPath`/`fill` groupé.
   - **Varié** : cercles `r = s·0.95`.
   - **Encre** (défaut) : cercles `r = s·0.62`, **avec `globalAlpha = al`** (opacité variable par point → effet encre).
   - Pendant la phase d'apparition (Fondu/Stylo), chaque point est dessiné avec `globalAlpha = (style==='Encre'?al:1) · reveal`.

**Animations d'apparition (tweak `entrance`, `_applyEntrance`)** — `dur = 4000 / max(1, entranceSpeed)` (tweak `entranceSpeed` 1–10, défaut 1) ; `entranceEnd = dur + 800` :
- **Convergence** : depuis une position aléatoire de l'écran, `delay = rand·dur·0.6`.
- **Stylo** (défaut maquette) : apparaît **sur place**, ordre **totalement aléatoire** (`delay = rand·dur`), `fade=150` (fondu rapide par point → impression de points posés au stylo).
- **Chute** : tombe du haut (`y0` négatif aléatoire), `delay = rand·dur`.
- **Montée** : monte du bas, `delay = rand·dur`.
- **Spirale** : depuis un cercle de rayon `max(w,h)·0.6`, `delay` selon l'angle (balayage circulaire).
- **Fondu** : sur place, `fade=600`, `delay = rand·dur`.
Changer `entrance` ou `entranceSpeed` **rejoue** l'animation.

**Chargement des polices** : `await document.fonts.load(...)` pour les 5 fontes puis `document.fonts.ready` AVANT le premier `_setup`, sinon l'échantillonnage du texte est faux.

### Traînée de points au curseur (`_spawnTrail` / `_drawTrail`)
- État `trailOn: boolean` (localStorage `hs-trail`, `'0'` = off ; défaut on). Bouton dans la nav (3 points en diagonale), rempli (`background:fg; color:bg`) quand actif. **Masqué ≤ 780px.**
- À chaque `mousemove`/`touchmove`, si `trailOn` et le throttle le permet (`rate` points/s, tweak `trailRate` défaut 12) : ajoute un point `{x,y (+ jitter ±2px), born: now, s: trailSize·(0.7..1.3)}`. Cap à 2500 points.
- Dans la boucle, `life = trailLife·1000` ms (tweak `trailLife` défaut 5s). Pour chaque point : `age=now−born`, retiré si `age≥life`, sinon dessiné `r=s`, `globalAlpha = min(1, 2·(1−age/life))` (reste opaque la 1re moitié de vie puis s'estompe). Couleur = `fg`.

### Tweaks (paramètres) du composant titre
Ces paramètres pilotent les particules. Dans la maquette ils sont éditables ; **en production, figez-les sur les valeurs par défaut ci-dessous** (sauf si vous voulez les exposer). Valeurs par défaut **à respecter** :

| Paramètre | Défaut | Plage / options |
|---|---|---|
| `titleFont` | `Serif` | Serif (Playfair+Cormorant) / Script (Dancing Script) / Sans (Anton) |
| `dotLayout` | **`Contour`** | Grille / Dispersé / Trame / Contour |
| `dotStyle` | **`Encre`** | Rond / Carré / Varié / Encre |
| `density` | **`2`** | 2–6 (pas d'échantillonnage en px ; + petit = + dense) |
| `entrance` | **`Stylo`** | Convergence / Stylo / Chute / Montée / Spirale / Fondu |
| `entranceSpeed` | **`1`** | 1–10 |
| `hoverEffect` | **`Tourbillon`** | Repousser / Attirer / Tourbillon / Dispersion / Aucun |
| `repel` | **`200`** | 1–200 px |
| `trailSize` | `3` | 1–10 px |
| `trailRate` | `12` | 1–30 pts/s |
| `trailLife` | `5` | 0.5–10 s |

### Détails sections accueil
- **Aperçu galerie** : eyebrow « Galerie » + H2 « Œuvres choisies » (`clamp(34px,5vw,56px)`) + lien « Voir toute la galerie → ». Grille `repeat(auto-fit, minmax(180px,1fr))`, gap 24px, 3 emplacements image `aspect-ratio:3/4`.
- **L'artiste** : eyebrow « L'artiste » + paragraphe Cormorant `clamp(24px,3.4vw,34px)` : « Je crée des illustrations au pointillé, entièrement à la main. Chaque œuvre naît de milliers de points patiemment posés [retour ligne] … [retour ligne] jusqu'à ce qu'une âme émerge du papier. » Puis 2 CTA : « En savoir plus » (contour) → À propos, « Me contacter » (plein `bg/fg`, hover opacity .82) → Contact.
- **Footer** : « HappySoul Illustrate — Illustration au pointillé » (Playfair) + « © 2026 ».

---

## Écran 2 — Galerie (`Galerie.dc.html`)

### Layout
`<main>` `max-width:1240px`, centré, `padding-top:104px`. Fond `DotHills`. Nav fixed.

- **En-tête centré** : eyebrow « Portfolio », H1 « Galerie » (`clamp(44px,7vw,82px)`), sous-titre Cormorant italic, puis **phrase d'astuce thème** (`themeHint`) qui change selon le thème :
  - Clair → « Astuce : passez en thème sombre pour découvrir les œuvres à l'encre blanche sur fond noir. »
  - Sombre → « Vous êtes en thème sombre : les œuvres sont à l'encre blanche sur fond noir. Repassez en clair pour les voir à l'encre noire sur fond blanc. »
- **Filtres** : pilules `Tout / Portraits / Nature / Animaux / Commandes`. Actif : `background:fg; color:bg; opacity:1` ; inactif : transparent, `opacity:.6`. Au clic, filtre la grille ; si une œuvre sélectionnée n'appartient plus au filtre choisi, le volet se ferme.
- **Grille** : `display:grid; grid-template-columns:repeat(auto-fill, 230px); justify-content:center; gap:26px 24px`. Chaque œuvre est un `<button>` (image `aspect-ratio:4/5` + titre Playfair 17px + médium 10px uppercase). L'œuvre sélectionnée a un `outline:2px solid currentColor; outline-offset:3px`. Hover : `opacity:.85`.
- Quand le volet est ouvert, le wrapper de la grille reçoit `padding-right: min(486px, 50vw)` (transition `padding-right .55s cubic-bezier(.4,0,.2,1)`) → la grille se resserre à gauche.

### Données des œuvres (9 entrées)
`{ slot, title, medium, cat, desc }` — voir `WORKS` dans le fichier. Catégories : Portraits, Nature, Animaux, Commandes. (Titres : Regard, Forêt silencieuse, Le renard, Plume, Mémoire, Le hibou, Floraison, Sur mesure I, Mains — descriptions complètes dans le fichier de référence.)

### Volet latéral (drawer)
- Monté **uniquement quand une œuvre est sélectionnée** (`selected !== null`).
- `position:fixed; top:0; right:0; bottom:0; width:min(454px,92vw); z-index:40; overflow-y:auto`, fond `bg`, `border-left:1px solid color-mix(... 14%)`, `box-shadow:-24px 0 50px rgba(0,0,0,.14)`.
- Animation d'entrée : `@keyframes drawerIn { from{translateX(72px); opacity:.6} to{translateX(0); opacity:1} }`, `.5s cubic-bezier(.4,0,.2,1) both`.
- Contenu (padding `30px 34px 60px`) : ligne catégorie + bouton **×** (rond, ferme le volet) ; image de l'œuvre (`aspect-ratio:4/5`) ; titre Playfair 30px ; médium 11px uppercase ; description 15px line-height 1.75 ; lien « Commander une pièce → » → Contact.
- ≤ 780px : largeur `min(420px, 100vw)`.

### Inversion des œuvres selon le thème
`artFilter = dark ? 'invert(1)' : 'none'` appliqué en `filter` sur **toutes** les images d'œuvres (grille + volet). L'artiste dépose une seule version (encre noire sur blanc) ; le thème sombre l'inverse. **Important** : ne pas mettre de `transition` CSS sur ce `filter` (l'inversion doit être instantanée).

### État (Galerie)
`dark`, `filter` (catégorie active, défaut 'Tout'), `selected` (œuvre ou null), `menuOpen`. Handlers : `setFilter`, `selectWork` (ouvre — **non basculant**, voir note), `onClose`, `toggleTheme`, `toggleMenu`.

> **Note d'implémentation** : dans la maquette, `selectWork` ne fait **pas** de toggle (il assigne toujours `selected = w`) — la fermeture se fait uniquement via le ×. En React standard vous pouvez rétablir un vrai toggle si désiré ; conservez le × dans tous les cas.

---

## Écran 3 — À propos (`A-propos.dc.html`)

`<main>` `max-width:1080px`, `padding-top:104px`. Fond `DotHills`, nav fixed, footer.

- **En-tête** : eyebrow « L'artiste », H1 « Derrière / les points » (`clamp(44px,7vw,82px)`, `<br>` entre les deux mots).
- **Bio en 2 colonnes** : `grid repeat(auto-fit, minmax(300px,1fr))`, gap 54px. Gauche : emplacement portrait (`aspect-ratio:4/5`). Droite : un grand paragraphe Cormorant 27px + 2 paragraphes Archivo 15px (textes exacts dans le fichier).
- **« La technique »** : H2 + 3 colonnes (`minmax(220px,1fr)`, gap 36px) numérotées 01/02/03 (Esquisse / Pointillé / Finitions), chacune avec un numéro Playfair 30px opacity .35, un titre 16px uppercase, un paragraphe 14px.
- **Citation** centrée Cormorant italic `clamp(26px,3.6vw,38px)` : « Un point n'est rien. Un million de points, c'est une âme. »
- **CTA** centré « Travaillons ensemble » (plein `bg/fg`, hover opacity .82) → Contact.

État : `dark`, `menuOpen` seulement.

---

## Écran 4 — Contact (`Contact.dc.html`)

`<main>` `max-width:1080px`, `padding-top:104px`. Fond `DotHills`, nav fixed, footer.

- **En-tête** : eyebrow « Contact », H1 « Écrivons-/nous ».
- **2 colonnes** `grid repeat(auto-fit, minmax(280px,1fr))`, gap 60px :
  - **Gauche (infos)** : intro Cormorant 23px, puis blocs Email (`bonjour@happysoul.art`, lien mailto), Instagram (`@happysoul.ink`), Atelier (« Lyon, France · sur rendez-vous »), Délais (« 2 à 4 semaines selon le format »). Chaque label : 11px uppercase letter-spacing .2em opacity .5.
  - **Droite (formulaire)** : champs Nom (text), Email (email), Sujet (select : Commande personnalisée / Question / Collaboration / Autre), Message (textarea rows 5). Style des champs : fond transparent, bordure basse `1px solid color-mix(... 35%)` (textarea : bordure complète + radius 4px), 16px, focus → `border-color:currentColor`. Bouton « Envoyer » (plein `bg/fg`, pilule, hover opacity .82).
- **Placeholder** : `::placeholder { color:currentColor; opacity:.4 }`. Options du `<select>` : forcer `color:#16150e` (lisibilité du menu natif).

### Validation (client) + état
État : `name, email, subject, message, errors{}, sent, sentName, dark, menuOpen`.
À la soumission (`onSubmit`, `preventDefault`) :
- `name` vide → « Indiquez votre nom. »
- `email` ne matche pas `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` → « Email invalide. »
- `message` trim < 10 caractères → « Quelques mots de plus, s.v.p. »
- Messages d'erreur en rouge `#c0563f`, 12px, sous chaque champ (`min-height:14px` réservé).
- Si aucune erreur : `sent = true`, mémorise `sentName`. Affiche un **écran de confirmation** (remplace le formulaire) : « Merci, {nom} ! » (Playfair 28px) + texte + bouton « Nouveau message » (`onReset` → vide le formulaire et `sent=false`).
- Pas d'envoi réseau dans la maquette — branchez votre endpoint (Server Action / route API Next) à la place du `setState({sent:true})`.

---

## Assets

- **Aucune image bundlée.** Tous les visuels sont des **emplacements** (`<image-slot>` dans la maquette) à remplacer par vos vraies images. IDs/emplacements : accueil `hs-work-1..3` ; galerie `gal-1..9` (+ vue volet) ; à propos `about-portrait`. En production : `next/image` (ou `<img>`) avec `object-fit:cover`, `aspect-ratio` 3/4 (accueil) ou 4/5 (galerie, portrait), `border-radius:4px`.
- **Rappel** : les images d'œuvres doivent être **encre noire sur fond clair** ; l'inversion thème sombre est gérée par `filter:invert(1)` (galerie). Fournir des PNG/SVG à fond transparent ou blanc pour que l'inversion reste propre.
- **Polices** : Google Fonts (Playfair Display, Cormorant Garamond, Archivo, + Dancing Script & Anton si vous gardez les variantes de titre).
- Aucune icône externe : les 3 icônes (thème, traînée, hamburger) sont des **SVG inline** (repris tels quels dans les fichiers).

---

## Fichiers de référence (dans `design_references/`)

- `HappySoul Illustrate.dc.html` — accueil + **toute la logique des particules, de la traînée et du parallax** (source de vérité pour la physique).
- `Galerie.dc.html` — galerie + volet + filtres + inversion thème.
- `A-propos.dc.html` — page à propos.
- `Contact.dc.html` — page contact + formulaire + validation.
- `DotHills.dc.html` — composant de fond parallax partagé (mêmes constantes que l'accueil).
- `image-slot.js` — implémentation de l'emplacement d'image de la maquette (référence comportementale uniquement ; à remplacer par `next/image`).

> En cas de doute sur une valeur, **le fichier de référence prime**. Ouvrez-les dans un navigateur pour voir le rendu et le comportement exacts.

---

## Ordre de travail suggéré

1. Setup Next.js + TS + polices + provider de thème (localStorage, anti-flash) + tokens couleurs.
2. Composant `DotHills` (fond parallax) — le valider seul.
3. Layout partagé : Nav + hamburger + footer + bascule thème.
4. Page **Accueil** : d'abord le canvas du titre (échantillonnage + boucle + interactions + apparition), puis la traînée, puis les sections.
5. Pages **Galerie** (grille + filtres + volet + inversion), **À propos**, **Contact** (formulaire + validation).
6. Responsive (breakpoints 780 / 700 px) + `prefers-reduced-motion`.
7. Brancher images réelles et endpoint du formulaire.
