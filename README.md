# 🎓 "Développeur web" — Séance de découverte pour des 3e (1h30)

Présentation du métier à des stagiaires de 3e, en deux temps :
**45 min de théorie** (deck Slidev) + **45 min d'atelier pratique** (projet web statique).

## 📁 Contenu du projet

| Dossier | Rôle |
|---------|------|
| `theorie/` | Deck **Slidev** de la présentation (partie théorique) |
| `pratique/` | **Hub "menu des missions"** de l'atelier (page statique HTML/CSS/JS) |
| `pratique/pokedex/` | **Pokédex terminé (la correction)** : toutes les fonctionnalités, interface soignée |
| `pratique/exercice-pokedex/` | **Pokédex à compléter (l'exercice)** : 3 missions (stats, navigation, attraper) |

## 🚀 Lancer la présentation

```bash
cd theorie
npm install        # une seule fois
npm run dev        # ouvre le navigateur sur http://localhost:3030
```

Clavier Slidev utile en direct : `F` plein écran, `O` vue d'ensemble, `S` notes du présentateur,
clic directionnel, `<`/`>` pour naviguer dans le diaporama.

> Export PDF de secours : `npm run export` (nécessite Chromium une fois, téléchargement
> automatique au premier lancement). Pratique si la connexion Internet flanche dans la salle.

## ⏱️ Planning suggéré (théorie — 45 min)

| Chapitre | Durée | Fichier | Outil / visuel associé |
|----------|-------|---------|------------------------|
| Couverture + accroche | 3 min | `slides.md` | 🎮 [my-room-in-3d](https://my-room-in-3d.vercel.app/) (iframe dans le deck ✅) |
| Le métier | 3 min | `chapters/01` | — |
| Comment marche un clic | 8 min | `chapters/02-metier.md` | ▶️ [designed-to-scale → Request Lifecycle](https://designed-to-scale.vercel.app/#/request-lifecycle/1) (ouvrir) |
| Réseau & sécurité | 6 min | `chapters/03-requete.md` | 🔐 [well-kept-secrets → What runs on crypto](https://well-kept-secrets.vercel.app/#/what-runs-on-crypto/1) (ouvrir) |
| Le langage (HTML/CSS/JS) | 7 min | `chapters/04-reseau.md` | ✏️ [Coddy Playground HTML](https://coddy.tech/playground/fr/html) (ouvrir) |
| Les API | 5 min | `chapters/05-langage.md` | 🧪 [Hoppscotch](https://hoppscotch.io/) + [PokeAPI](https://pokeapi.co/) |
| Git | 4 min | `chapters/06-api.md` | — |
| Outils & IA | 5 min | `chapters/07-git.md`, `chapters/08-outils-ia.md` | 📘 [quickref.me](https://quickref.me/) |
| Transition atelier | 3 min | `chapters/09-transition.md` | — |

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
| 🕵️ Projet Pokédex | [exercice](pratique/exercice-pokedex/index.html) + [correction](pratique/pokedex/index.html) | ⭐⭐⭐ |

3. **Bonus** (si finis en avance) : [Flexbox Froggy](https://flexboxfroggy.com/#fr),
   [CSS Diner](https://css-diner.netlify.app/), [Git Branching](https://learngitbranching.js.org/?locale=fr_FR).

💡 Le hub embarque un **chronomètre de 45 min** (en haut, boutons ▶ / ↺) : lance-le au début de l'atelier !

### Conseils d'accompagnement
- **Projet Pokédex (mission la plus technique)** : les stagiaires complètent
  `exercice-pokedex/script.js` : afficher les statistiques en texte, brancher les
  boutons de navigation, puis celui qui ajoute un Pokémon à l'équipe. Les barres de
  statistiques sont un bonus. Les indices sont sur la page et l'équipe est déjà
  prête à s'afficher. La correction est dans `pokedex/` (« 👀 Voir la correction ») :
  retrouve les mêmes missions dans `renderPokemon`, avec les barres et quelques
  fonctionnalités supplémentaires. Les deux utilisent l'**API Tyradex**
  (https://tyradex.app/) qui accepte les **noms français** — du coup « dracaufeu » ou « évoli »
  fonctionnent du premier coup, comme le brouillon Gemini. L'exercice charge « pikachu »
  automatiquement à l'ouverture pour ne jamais montrer une page vide.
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
- [PokeAPI](https://pokeapi.co/) via [le guide Pokédex](https://pokeapi.co/how-tos/pokedex-promise-v2)
