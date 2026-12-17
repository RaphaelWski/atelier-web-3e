---
transition: fade-out
---

# <span class="title-emoji">🖱️</span> Vous cliquez… et ensuite ?

<div class="mt-4 text-lg"></div>

Voici ce que fait votre navigateur, étape par étape :

<div class="steps mt-4">
  <div class="step"><b>1.</b> 📋 Il découpe l'adresse (« domaine ») en morceaux</div>
  <div class="step"><b>2.</b> 📬 Il demande au <b>DNS</b> : « où se trouve le serveur ? »</div>
  <div class="step"><b>3.</b> 📡 Il envoie une requête <b>HTTP</b> au serveur</div>
  <div class="step"><b>4.</b> 📦 Le serveur renvoie la <b>réponse</b> : le contenu de la page</div>
  <div class="step"><b>5.</b> 🎨 Le navigateur affiche avec <b>HTML + CSS + JS</b></div>
</div>

<div v-click class="mt-8 text-center text-xl">
Tout ça en <b>&lt; 1 seconde</b>. 🏎️ <span class="opacity-70">— et pourtant, ça tombe en panne parfois.</span>
</div>

<!--
- Reprendre les mots-clés : DNS, HTTP, requête/réponse. On les revoit juste après en interactif.
-->

---
layout: center
---

# <span class="title-emoji">🎬</span> Le cycle d'une requête, en version animée

Une animation qui montre le trajet complet : **vous → Internet → les serveurs du monde → vous**.

<div class="frame mt-3 hint">
  <div class="frame-label">🔗 Lien vers l'animation interactive</div>
  <div class="mt-2 text-center text-sm opacity-80">
    <b>Designed to Scale</b> — « Request Lifecycle » : cliquez, avancez les étapes, observez.
  </div>
</div>

<a class="btn big" href="https://designed-to-scale.vercel.app/#/request-lifecycle/1" target="_blank" rel="noopener">▶️ Lancer l'animation interactive ↗</a>

<div class="mt-4 text-sm opacity-70">
Mots à retenir : <code>client</code> · <code>serveur</code> · <code>DNS</code> · <code>HTTP</code> · <code>réponse</code>
</div>

<!--
- OUVREZ l'onglet et faites l'animation une fois, pas à pas, en commentant.
- Pendant l'animation : demandez aux stagiaires de décrire ce qu'ils voient (le trajet qui part de l'ordinateur, passe par des serveurs…).
- Revenir à la présentation ensuite.
-->
