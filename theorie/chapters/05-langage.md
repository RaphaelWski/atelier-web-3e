---
transition: fade-out
---

# <span class="title-emoji">🧱</span> HTML · <span class="title-emoji">🎨</span> CSS · <span class="title-emoji">🕹️</span> JavaScript

Toutes les pages web sont faites de ces **3 ingrédients** :

<div class="grid grid-cols-3 gap-4 mt-6">
  <div class="card center">
    <div class="text-3xl">🧱</div>
    <b>HTML</b><br/>
    La <b>structure</b><br/>
    <small class="opacity-70">le squelette 🦴</small>
  </div>
  <div class="card center">
    <div class="text-3xl">🎨</div>
    <b>CSS</b><br/>
    La <b>décoration</b><br/>
    <small class="opacity-70">les habits 👕</small>
  </div>
  <div class="card center">
    <div class="text-3xl">🕹️</div>
    <b>JavaScript</b><br/>
    Le <b>comportement</b><br/>
    <small class="opacity-70">le cerveau 🧠</small>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl">
Un site sans le cerveau = <b>statique</b>. Avec le cerveau = <b>interactif</b> ✨
</div>

<!--
- Donner un exemple concret sur une vraie page (la page d'accueil du site de l'école ?).
- Le menu qui se déroule, le bouton "j'aime" qui change de couleur… = JavaScript.
-->

---
transition: slide-up
---

# <span class="title-emoji">👀</span> Le code, ça ressemble à quoi ?

Du texte. Rien que du texte. Mais dans un langage avec des règles.

```html
<h1>Bonjour !</h1>
<p>Je suis une page web.</p>

<style>
  h1 { color: deeppink; }   /* 🎨 la décoration */
</style>

<script>
  alert("Coucou !");        /* 🕹️ le comportement */
</script>
```

<div v-click class="mt-4 text-lg">
Augmentez la police du <code>&lt;h1&gt;</code>, changez la couleur… et vous "codez". C'est aussi simple que ça 🤯
</div>

<!--
- Expliquer les balises : `<tag>` s'ouvre, `</tag>` se ferme (comme un sandwich).
- Le navigateur lit ce texte et l'affiche. C'est tout !
-->

---
layout: center
---

# <span class="title-emoji">✏️</span> Le terrain de jeu : on modifie en direct

Dans ce bac à sable, vous tapez du code et le **résultat change instantanément**.

<div class="frame mt-3 hint">
  <div class="frame-label">🔗 Lien vers le terrain de jeu</div>
  <div class="mt-2 text-center text-sm opacity-80">
    <b>Coddy · Playground HTML</b> (en français) — code à gauche, résultat à droite.
  </div>
</div>

<a class="btn big" href="https://coddy.tech/playground/fr/html" target="_blank" rel="noopener">✏️ Ouvrir le terrain de jeu ↗</a>

<div class="mt-4 text-center text-md">
👉 <b>Juste là ensemble</b> : on change le texte, la couleur, la police… <b>puis c'est vous qui proposez !</b>
</div>

<!--
- En direct : modifier le titre, changer une couleur en direct devant eux.
- Laisser les 2 stagiaires proposer une modification chacun (texte, couleur de fond, emoji).
- Rappel : HTML structure, CSS décoration. On vient de le voir → on le pratique maintenant.
- Revenir à la présentation pour la suite.
-->
