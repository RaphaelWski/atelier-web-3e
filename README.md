# 🎓 "Développeur web" — Séance de découverte pour des 3e (1h30)

Présentation du métier à des stagiaires de 3e, en deux temps :
**45 min de théorie** (deck Slidev) + **45 min d'atelier pratique** (projet web statique).

## 📁 Contenu du projet

| Dossier | Rôle |
|---------|------|
| `theorie/` | Deck **Slidev** de la présentation (partie théorique) |
| `pratique/` | **Hub "menu des missions"** de l'atelier (page statique HTML/CSS/JS) |
| `pratique/pokedex/` | **Pokédex complet** : une version avec davantage de fonctionnalités |
| `pratique/exercice-pokedex/` | **Pokédex à personnaliser** : 3 petites missions guidées |

## 🚀 Lancer la présentation

```bash
cd theorie
npm install        # une seule fois
npm run dev        # ouvre le navigateur sur http://localhost:3030
```

Utilise les flèches pour naviguer et `O` pour la vue d'ensemble. Pour voir tes notes,
clique sur **Presenter Mode** dans la barre de navigation : ouvre cette vue sur ton
écran et laisse la présentation normale sur l'écran des élèves. Les notes ne sont
pas affichées dans la présentation normale ; elles restent toutefois accessibles
dans les sources et dans la vue présentateur.

> Export PDF de secours : `npm run export` (nécessite Chromium une fois, téléchargement
> automatique au premier lancement). Pratique si la connexion Internet flanche dans la salle.

## ⏱️ Planning suggéré (théorie — 45 min)

| Chapitre | Durée | Fichier | Outil / visuel associé |
|----------|-------|---------|------------------------|
| Couverture | 2 min | `slides.md` | — |
| Le métier | 5 min | `chapters/02-metier.md` | — |
| Web et Internet | 3 min | `chapters/01-intro.md`, `chapters/04-reseau.md` | — |
| Comment marche un clic | 7 min | `chapters/03-requete.md` | ▶️ [Request Lifecycle](https://designed-to-scale.vercel.app/#/request-lifecycle/1) |
| HTML, CSS et JavaScript | 7 min | `chapters/05-langage.md` | ✏️ [Coddy Playground HTML](https://coddy.tech/playground/fr/html) |
| Les API | 5 min | `chapters/06-api.md` | 🧪 [Hoppscotch](https://hoppscotch.io/) + [Tyradex](https://tyradex.app/api/v1/pokemon/pikachu) |
| Git, outils et IA | 6 min | `chapters/07-git.md`, `chapters/08-outils-ia.md` | 📘 [quickref.me](https://quickref.me/) |
| Protocoles et sécurité | 5 min | `chapters/10-protocoles.md` | 🔐 [What runs on crypto](https://well-kept-secrets.vercel.app/#/what-runs-on-crypto/1) |
| Le web en 3D | 3 min | `chapters/11-web-3d.md` | 🎮 [my-room-in-3d](https://my-room-in-3d.vercel.app/) |
| Transition atelier | 2 min | `chapters/09-transition.md` | — |

> ⚠️ **Important** : `designed-to-scale`, `well-kept-secrets`, `coddy` et `hoppscotch`
> **bloquent l'iframe** (X-Frame-Options). Le deck affiche donc de gros boutons
> « Ouvrir ↗ » : bascule d'onglet, puis « Revenir ». Entraîne-toi une fois avant la séance !

## 🎮 L'atelier pratique (45 min)

1. Ouvre `pratique/index.html` dans un navigateur (double-clic, ou un petit serveur si tu veux).
2. Les 2 stagiaires choisissent **une mission parmi 4** :

| Mission | Lien | Difficulté |
|---------|------|------------|
| 🐸 Ma première page web | [learnhtmlcss.online](https://learnhtmlcss.online/app.html?id=2095) | ⭐ |
| 🤖 Comprendre l'IA (tokens) | [codedex.io/gen-ai/02-tokens](https://www.codedex.io/gen-ai/02-tokens) | ⭐⭐ |
| 🧠 JavaScript en jouant | [codedex.io/javascript](https://www.codedex.io/javascript) | ⭐⭐ |
| 🕵️ Projet Pokédex | [exercice](pratique/exercice-pokedex/index.html) + [version complète](pratique/pokedex/index.html) | ⭐⭐⭐ |

3. **Bonus** (si finis en avance) : [Flexbox Froggy](https://flexboxfroggy.com/#fr),
   [CSS Diner](https://css-diner.netlify.app/), [Git Branching](https://learngitbranching.js.org/?locale=fr_FR).

💡 Le hub embarque un **chronomètre de 45 min** (en haut, boutons ▶ / ↺) : lance-le au début de l'atelier !

### Conseils d'accompagnement
- **Projet Pokédex** : ouvrir `pratique/exercice-pokedex/` dans un éditeur et
  `index.html` dans le navigateur. Les stagiaires modifient `script.js` pour choisir
  le Pokémon de départ et ajouter son poids à la fiche, puis `index.html` pour
  personnaliser un bouton. Après chaque modification : enregistrer et actualiser.
  Les indices et un exemple de solution sont sur la page ; `moteur.js` contient la
  partie technique et n'est pas à modifier. En bonus, les élèves peuvent utiliser
  la navigation et créer une équipe, ou explorer la version complète dans `pokedex/`.
  Les deux utilisent l'**API Tyradex** (https://tyradex.app/) : une connexion
  Internet est nécessaire et les noms français comme « dracaufeu » fonctionnent.
- ⚠️ PokeAPI (l'API officielle) ne répond qu'en anglais : `pokemon-species` permet d'**afficher**
  les noms FR, mais la recherche `/pokemon/dracaufeu` renvoie 404. Tu peux en parler en
  « pour aller plus loin » avec le [tuto officiel](https://pokeapi.co/how-tos/pokedex-promise-v2).
- Les stagiaires sont **2 sur 1 PC** : propose leçon 1 ensemble, puis qu'ils alternent
  ou switchent de mission au bout de 20 min.
- Fin de séance : `pratique/index.html` est lui-même un site modifiable — c'est le
  "cadeau" : ouvrir `style.css` et changer les couleurs devant eux, c'est bluffant.

## 🧠 Sources & inspirations
- Slides interactives : [Designed to Scale — System Design](https://designed-to-scale.vercel.app/), [Well-Kept Secrets](https://well-kept-secrets.vercel.app/)
- [my-room-in-3d](https://my-room-in-3d.vercel.app/) — démo Three.js immersive
- [Coddy (playground HTML)](https://coddy.tech/playground/fr/html) · [Hoppscotch](https://hoppscotch.io/) · [quickref.me](https://quickref.me/)
- [Tyradex](https://tyradex.app/) — API utilisée dans la présentation et l'atelier
- [PokeAPI](https://pokeapi.co/) via [le guide Pokédex](https://pokeapi.co/how-tos/pokedex-promise-v2)
