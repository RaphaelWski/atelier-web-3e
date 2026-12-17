/* ============================================================
   Mon Pokédex — VERSION COMPLÈTE (la « correction »)
   ------------------------------------------------------------
   L'API Tyradex (https://tyradex.app/) accepte les NOMS FRANÇAIS :
      https://tyradex.app/api/v1/pokemon/dracaufeu

   On fait tout avec async / await, la version moderne de
   « attends que le serveur réponde, puis continue ».
   ============================================================ */

const API_BASE = "https://tyradex.app/api/v1/pokemon/";
const MAX_DEX   = 1025; // le Pokédex national s'arrête là !

const searchInput = document.getElementById("search-input");
const searchBtn   = document.getElementById("search-btn");
const randomBtn   = document.getElementById("random-btn");
const resultBox   = document.getElementById("result");

const TEAM_KEY = "pokedex-equipe";
let currentId  = null;          // numéro du Pokémon affiché (pour Précédent / Suivant)
let shiny      = false;         // vrai si on affiche le sprite shiny ✨
let currentPokemon = null;      // les données du Pokémon affiché

/* ------------------------------------------------------------
   COULEURS DES TYPES (par nom français, sans accents)
   ------------------------------------------------------------ */
const TYPE_COLORS = {
  fe: "#ef4444",      /* Feu       */
  eau: "#3b82f6",     /* Eau       */
  plante: "#22c55e",  /* Plante    */
  electrik: "#eab308",/* Électrik  */
  psy: "#ec4899",     /* Psy       */
  glace: "#38bdf8",   /* Glace     */
  dragon: "#6366f1",  /* Dragon    */
  tenebres: "#9333ea",/* Ténèbres  */
  fee: "#f472b6",     /* Fée       */
  insecte: "#a3e635", /* Insecte   */
  roche: "#b45309",   /* Roche     */
  sol: "#d97706",     /* Sol       */
  vol: "#60a5fa",     /* Vol       */
  poison: "#a855f7",  /* Poison    */
  acier: "#94a3b8",   /* Acier     */
  combat: "#f97316",  /* Combat    */
  normal: "#9ca3af",  /* Normal    */
  spectre: "#8b5cf6", /* Spectre   */
  stellar: "#facc15", /* Stellaire */
};

const colorOf = (typeName) =>
  TYPE_COLORS[typeName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")] || "#9ca3af";

/* ------------------------------------------------------------
   1. Événements — Chercher, Surprise, Entrée
   ------------------------------------------------------------ */
searchBtn.addEventListener("click", doSearch);
searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });
randomBtn.addEventListener("click", () => fetchPokemon(Math.floor(Math.random() * 151) + 1));

function doSearch() {
  const raw = searchInput.value.trim();
  if (!raw) {
    renderMessage("⌨️ Tape d'abord un nom (ex : <b>dracaufeu</b>) ou un numéro !");
    return;
  }
  fetchPokemon(cleanName(raw));
}

/* Les accents ne gênent pas Tyradex, mais on les retire quand même
   pour être sûrs : « évoli » et « evoli » donnent le même résultat. */
function cleanName(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* ------------------------------------------------------------
   2. fetchPokemon — demander les données à l'API
   ------------------------------------------------------------ */
async function fetchPokemon(idOrName) {
  renderLoading();
  currentPokemon = null;

  try {
    const response = await fetch(API_BASE + encodeURIComponent(String(idOrName)));
    const data = await response.json();

    // Tyradex renvoie HTTP 200 même si le Pokémon n'existe pas :
    // il met un champ "status": 404 dans la réponse.
    if (!response.ok || data.status === 404 || !data.pokedex_id) {
      throw new Error("Pokémon introuvable");
    }

    currentPokemon = data;
    currentId = data.pokedex_id;
    shiny = false;
    render(data);

  } catch (err) {
    renderMessage(`😢 <b>${err.message || "Oups, erreur réseau"}</b> !<br/>Vérifie l'orthographe (en français si possible), ou réessaie plus tard.`);
  }
}

/* ------------------------------------------------------------
   3. Afficher le Pokémon
   ------------------------------------------------------------ */
function render(pokemon) {
  const id    = pokemon.pokedex_id;
  const types = pokemon.types || [];
  const color = colorOf(types[0]?.name || "normal");

  const typesHtml = types
    .map((t) => `<span class="type-chip" style="--chip-color: ${colorOf(t.name)}">${t.name}</span>`)
    .join("");

  const statsHtml = [
    ["hp", "PV"], ["atk", "Attaque"], ["def", "Défense"],
    ["spe_atk", "Atq. Spé."], ["spe_def", "Déf. Spé."], ["vit", "Vitesse"],
  ].map(([key, label]) => {
    const val = pokemon.stats?.[key] ?? 0;
    return `
      <div class="stat-row">
        <div class="stat-label">${label}</div>
        <div class="stat-bar"><div class="stat-fill" style="width:${Math.min(100, Math.round((val / 255) * 100))}%"></div></div>
        <div class="stat-val">${val}</div>
      </div>`;
  }).join("");

  const sprite = shiny ? pokemon.sprites.shiny : pokemon.sprites.regular;

  const evols = evolHtml(pokemon);

  resultBox.innerHTML = `
    <div class="pokemon-card" style="--type: ${color}">
      <div class="num">N° ${String(id).padStart(3, "0")}</div>

      <div class="sprite-wrap">
        <div class="sprite-ring"></div>
        ${sprite ? `<img class="sprite" src="${sprite}" alt="${pokemon.name.fr}" />` : ""}
      </div>

      <h2 class="name"><span class="name-fr">${pokemon.name.fr}</span>
        <span class="name-en">${pokemon.name.en || ""}</span>
      </h2>

      <div class="types">${typesHtml}</div>

      <button id="shiny-btn" class="btn small ghost shiny-toggle">✨ Mode ${shiny ? "normal" : "shiny"}</button>

      <div class="measures">
        <span class="measure">📏 ${pokemon.height || "?"}</span>
        <span class="measure">⚖️ ${pokemon.weight || "?"}</span>
        <span class="measure">🏷️ ${pokemon.category || ""}</span>
      </div>

      <div class="stats">${statsHtml}</div>

      ${evols}

      <div class="card-actions">
        <div class="nav-btns">
          <button id="prev-btn" class="btn small ghost">← Précédent</button>
          <button id="next-btn" class="btn small ghost">Suivant →</button>
        </div>
        <button id="catch-btn" class="btn small catch">🎯 Attraper !</button>
      </div>
    </div>
  `;

  // On branche les boutons de la carte
  document.getElementById("shiny-btn").addEventListener("click", toggleShiny);
  document.getElementById("prev-btn").addEventListener("click", () => moveBy(-1));
  document.getElementById("next-btn").addEventListener("click", () => moveBy(1));
  document.getElementById("catch-btn").addEventListener("click", catchIt);
}

/* ------------------------------------------------------------
   4. Bouton ✨ shiny / normal
   ------------------------------------------------------------ */
function toggleShiny() {
  shiny = !shiny;
  if (currentPokemon) render(currentPokemon);
}

/* ------------------------------------------------------------
   5. Précédent / Suivant
   ------------------------------------------------------------ */
function moveBy(delta) {
  if (currentId === null) return;
  const next = currentId + delta;
  if (next < 1) { toast("Déjà le tout premier Pokémon ! 😅"); return; }
  if (next > MAX_DEX) { toast("C'est la fin du Pokédex ! 🏁"); return; }
  fetchPokemon(next);
}

/* ------------------------------------------------------------
   6. Attraper ! → « Mon équipe »
   ------------------------------------------------------------ */
function catchIt() {
  if (!currentPokemon) return;

  let team = loadTeam();
  const slot = {
    id: currentPokemon.pokedex_id,
    name: currentPokemon.name.fr,
    img: currentPokemon.sprites.regular || currentPokemon.sprites.shiny || "",
  };

  if (team.some((p) => p.id === slot.id)) {
    toast("Il est déjà dans ton équipe ! 🎾");
    return;
  }

  if (team.length >= 6) {
    toast("Équipe pleine ! (6 max, comme le jeu) 🧢");
    return;
  }

  team.push(slot);
  localStorage.setItem(TEAM_KEY, JSON.stringify(team));
  renderTeam();
  toast(`🎉 ${slot.name} attrapé !`);
}

/* ------------------------------------------------------------
   7. Mon équipe — affichage + gestion
   ------------------------------------------------------------ */
function loadTeam() {
  try { return JSON.parse(localStorage.getItem(TEAM_KEY)) || []; }
  catch { return []; }
}

function renderTeam() {
  const team = loadTeam();
  const grid = document.getElementById("team");
  const empty = document.getElementById("team-empty");

  empty.classList.toggle("hidden", team.length > 0);

  grid.innerHTML = team.map((p, i) => `
    <div class="team-slot" data-idx="${i}" title="Clique pour l'afficher">
      <span class="rm" data-idx="${i}">✕</span>
      ${p.img ? `<img src="${p.img}" alt="${p.name}" />` : "🐣"}
      <span class="slot-name">${p.name}</span>
    </div>
  `).join("");

  grid.querySelectorAll(".team-slot").forEach((slot) => {
    slot.addEventListener("click", (e) => {
      if (e.target.classList.contains("rm")) {
        removeFromTeam(Number(slot.dataset.idx));
        return;
      }
      fetchPokemon(team[slot.dataset.idx].id);
    });
  });
}

function removeFromTeam(idx) {
  const team = loadTeam();
  team.splice(idx, 1);
  localStorage.setItem(TEAM_KEY, JSON.stringify(team));
  renderTeam();
}

/* ------------------------------------------------------------
   8. Petit texte « évolutions »
   ------------------------------------------------------------ */
function evolHtml(pokemon) {
  const parts = [];
  const pre  = pokemon.evolution?.pre  || [];
  const next = pokemon.evolution?.next || [];

  if (pre.length)  parts.push(`Évolue de : <b>${pre.map((p) => p.name).join(", ")}</b>`);
  if (next.length) parts.push(`Évolue en : <b>${next.map((p) => `${p.name}${p.condition ? " (" + p.condition + ")" : ""}`).join(", ")}</b>`);

  return parts.length
    ? `<p class="evolutions">${parts.join("<br/>")}</p>`
    : "";
}

/* ------------------------------------------------------------
   9. États : chargement / message
   ------------------------------------------------------------ */
function renderLoading() {
  resultBox.innerHTML = `
    <div class="skeleton">
      <div class="skel-ring"></div>
      <div class="skel-line"></div>
      <div class="skel-line" style="width: 40%"></div>
    </div>`;
}

function renderMessage(html) {
  resultBox.innerHTML = `<div class="msg-box">${html}</div>`;
}

/* ------------------------------------------------------------
   10. Toast (petit message en bas d'écran)
   ------------------------------------------------------------ */
const toastEl = document.getElementById("toast");
let toastTimer = null;
function toast(message) {
  toastEl.innerHTML = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

/* ------------------------------------------------------------
   11. Démarrage
   ------------------------------------------------------------ */
renderTeam();

// Un exemple dès l'ouverture : pas de page vide !
searchInput.value = "pikachu";
fetchPokemon("pikachu");
