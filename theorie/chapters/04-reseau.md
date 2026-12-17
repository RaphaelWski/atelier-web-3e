---
transition: fade-out
---

# 🌐 Internet ≠ Web

<div class="grid grid-cols-2 gap-4 mt-6">
  <div class="card">
    🌍 <b>Internet</b><br/>
    Le <b>réseau</b> de tous les ordinateurs du monde.<br/>
    <small class="opacity-70">(le « tuyau »)</small>
  </div>
  <div class="card">
    🕸️ <b>Le web</b><br/>
    Un <b>service</b> qui voyage sur Internet (les pages).<br/>
    <small class="opacity-70">(un « robinet » parmi d'autres : mail, jeux, vidéo…)</small>
  </div>
</div>

<div v-click class="mt-8 text-lg">
Pour que ces machines se comprennent, il faut des <b>protocoles</b> : des <b>règles communes</b>.
</div>

@@@ notes
- Analogie : le téléphone (réseau) vs les gens qui s'appellent (services).
- Le web = l'un des services qui tourne sur Internet. Chat, mail, jeux en ligne = d'autres services.
@@@

---
transition: slide-up
---

# 📡 Les protocoles : les règles de la route

<div class="stack mt-4">
  <div class="stack-item"><b>TCP/IP</b> — le <b>camion</b> qui découpe et livre les données 🚚</div>
  <div class="stack-item"><b>DNS</b> — <b>l'annuaire</b> : transforme <code>google.fr</code> en adresse numérique 📇</div>
  <div class="stack-item"><b>HTTP</b> — la <b>langue</b> parlée entre le navigateur et le serveur 🗣️</div>
  <div class="stack-item"><b>HTTPS</b> — la même langue, mais <b>chiffrée</b> 🔐</div>
  <div class="stack-item"><b>WebSocket</b> — le téléphone en continu (jeux, chat en direct) ☎️</div>
</div>

<div v-click class="mt-8 text-lg">
Le <b>S</b> de HTTPS = votre mot de passe, vos messages… <b>illisibles</b> pour les curieux. 🕵️
</div>

@@@ notes
- « Qu'est-ce que le cadenas dans la barre d'adresse ? » → HTTPS ! Le cadenas = c'est chiffré.
- La slide suivante montre pourquoi le chiffrement, c'est vital.
@@@

---
layout: center
---

# 🔐 Pourquoi chiffrer ses messages ?

Une animation interactive pour comprendre ce que fait la <b>crypto</b> (le chiffrement).

<div class="frame mt-3 hint">
  <div class="frame-label">🔗 Lien vers l'animation interactive</div>
  <div class="mt-2 text-center text-sm opacity-80">
    <b>Well-Kept Secrets</b> — « What runs on crypto » : un message, un verrou, des curieux entre les deux.
  </div>
</div>

<a class="btn big" href="https://well-kept-secrets.vercel.app/#/what-runs-on-crypto/1" target="_blank" rel="noopener">🔐 Ouvrir l'animation ↗</a>

<div class="mt-4 text-sm opacity-70">
Idée clé : sans chiffrement, n'importe qui peut lire ce qui circule. C'est pour ça que le <code>https</code> existe !
</div>

@@@ notes
- Montrer 2-3 écrans de l'animation (le message partant d'Alice pour Bob, interloque par une oreille indiscrète au milieu).
- Le chiffrement = transformer le message pour que seul le bon destinataire puisse le lire.
- Revenir à la présentation.
@@@
