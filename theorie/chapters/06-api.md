---
transition: fade-out
---

# <span class="title-emoji">🍔</span> Une API, c'est comme un restaurant

<div class="grid grid-cols-2 gap-6 mt-8 items-center">
  <div class="card">
    🪑 Vous dites au serveur : <b>« Un menu, s'il vous plaît »</b><br/>
    <small class="opacity-70">→ le cuisinier prépare, le serveur vous l'apporte</small>
  </div>
  <div class="card">
    💻 Votre programme dit à l'<b>API</b> : <b>« Donne-moi un Pokémon »</b><br/>
    <small class="opacity-70">→ l'API renvoie les données promises 📦</small>
  </div>
</div>

<div v-click class="mt-8 text-center text-xl">
<b>API</b> = une <b>porte d'entrée officielle</b> vers les données d'un service. On lui demande, elle répond.
</div>

<!--
- Comme un restaurant : vous ne rentrez jamais dans la cuisine, vous commandez et on vous sert.
- Mêmes mots-clés que le chapitre 3 : requête (la commande) → réponse (le plat).
-->

---
layout: center
---

# <span class="title-emoji">📡</span> Parlons à une vraie API : Tyradex

<b>Tyradex</b> répond aux requêtes <b>HTTP</b> avec des données Pokémon en français.

<div class="card mt-4 text-base">
  <code class="text-sm">https://tyradex.app/api/v1/pokemon/pikachu</code>
</div>

<div class="card mt-3 text-sm">
  <pre class="m-0">{
  "pokedex_id": 25,
  "name": { "fr": "Pikachu" },
  "height": "0,4 m",
  "weight": "6,0 kg"
}</pre>
  <small class="opacity-70">(extrait simplifié des données <b>JSON</b> échangées sur le web)</small>
</div>

<a class="btn big" href="https://hoppscotch.io/" target="_blank" rel="noopener">🧪 Démo : Hoppscotch (l'atelier de test) ↗</a>

<div class="mt-3 text-sm text-center opacity-80">
🎲 Vous choisissez le Pokémon, on envoie la requête → dans l'<b>atelier</b>, on en fait plus !
</div>

<!--
- Ouvrir Hoppscotch ou directement l'URL Tyradex dans le navigateur pour afficher le JSON.
- Chaque stagiaire choisit un Pokémon en français, par exemple dracaufeu.
- Retrouver `name.fr`, `height` et `weight` : ce sont des données utilisées dans l'atelier Pokédex.
-->
