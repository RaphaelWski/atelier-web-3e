---
transition: fade-out
---

# 🍔 Une API, c'est comme un restaurant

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

@@@ notes
- Comme un restaurant : vous ne rentrez jamais dans la cuisine, vous commandez et on vous sert.
- Mêmes mots-clés que le chapitre 3 : requête (la commande) → réponse (le plat).
@@@

---
layout: center
---

# 📡 Parlons à une vraie API : la PokeAPI

La <b>PokeAPI</b> (Pokémon) répond aux requêtes <b>HTTP</b>… en données brutes.

<div class="card mt-4 text-base">
  <code class="text-sm">https://pokeapi.co/api/v2/pokemon/pikachu</code>
</div>

<div class="card mt-3 text-sm">
  <pre class="m-0">{
  "name": "pikachu",
  "height": 4,
  "types": [ { "type": { "name": "electric" } } ]
}</pre>
  <small class="opacity-70">(c'est du <b>JSON</b> : le format de données échangé sur le web)</small>
</div>

<a class="btn big" href="https://hoppscotch.io/" target="_blank" rel="noopener">🧪 Démo : Hoppscotch (l'atelier de test) ↗</a>

<div class="mt-3 text-sm text-center opacity-80">
🎲 Vous choisissez le Pokémon, on envoie la requête → dans l'<b>atelier</b>, on en fait plus !
</div>

@@@ notes
- OUVREZ Hoppscotch (ou direct PokeAPI dans le navigateur si plus simple). Collez l'URL, envoyez, affichez le JSON.
- Chaque stagiaire choisit un Pokémon. Montrer que le navigateur sait aussi afficher du JSON.
- L'atelier Pokédex utilise une autre API, Tyradex, qui fournit aussi des noms français.
@@@
