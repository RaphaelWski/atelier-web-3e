const API_BASE = "https://tyradex.app/api/v1/pokemon/";
const MAX_DEX   = 1025;

const searchInput = document.getElementById("search-input");
const searchBtn   = document.getElementById("search-btn");
const randomBtn   = document.getElementById("random-btn");
const resultBox   = document.getElementById("result");

const TEAM_KEY = "pokedex-equipe";
let currentId  = null;
let shiny      = false;
let currentPokemon = null;

const TYPE_COLORS = {
  feu: "#ef4444", eau: "#3b82f6", plante: "#22c55e", electrik: "#eab308",
  psy: "#ec4899", glace: "#38bdf8", dragon: "#6366f1", tenebres: "#9333ea",
  fee: "#f472b6", insecte: "#a3e635", roche: "#b45309", sol: "#d97706",
  vol: "#60a5fa", poison: "#a855f7", acier: "#94a3b8", combat: "#f97316",
  normal: "#9ca3af", spectre: "#8b5cf6", stellaire: "#facc15",
};

const colorOf = (typeName) =>
  TYPE_COLORS[typeName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")] || "#9ca3af";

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

function cleanName(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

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
    renderPokemon(data);

  } catch (err) {
    renderMessage(`😢 <b>${err.message || "Oups, erreur réseau"}</b> !<br/>Vérifie l'orthographe (en français si possible), ou réessaie plus tard.`);
  }
}

function renderPokemon(pokemon) {
  const id    = pokemon.pokedex_id;
  const types = pokemon.types || [];
  const color = colorOf(types[0]?.name || "normal");

  const typesHtml = types
    .map((type) => `<span class="type-chip" style="--chip-color: ${colorOf(type.name)}">${type.name}</span>`)
    .join("");

  // Mission ① : les statistiques (avec les barres en bonus).
  const stats = pokemon.stats || {};
  const statsHtml = `
    ${statHtml("PV", stats.hp)}
    ${statHtml("Attaque", stats.atk)}
    ${statHtml("Défense", stats.def)}
    ${statHtml("Atq. Spé.", stats.spe_atk)}
    ${statHtml("Déf. Spé.", stats.spe_def)}
    ${statHtml("Vitesse", stats.vit)}
  `;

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

  // Mission ② : Précédent et Suivant.
  document.getElementById("prev-btn").addEventListener("click", () => {
    if (currentId > 1) fetchPokemon(currentId - 1);
    else toast("Déjà le tout premier Pokémon ! 😅");
  });
  document.getElementById("next-btn").addEventListener("click", () => {
    if (currentId < MAX_DEX) fetchPokemon(currentId + 1);
    else toast("C'est la fin du Pokédex ! 🏁");
  });

  // Mission ③ : Attraper.
  document.getElementById("catch-btn").addEventListener("click", catchIt);
  document.getElementById("shiny-btn").addEventListener("click", toggleShiny);
}

function statHtml(label, stat) {
  const value = stat ?? 0;
  const width = Math.min(100, Math.round((value / 255) * 100));
  return `
    <div class="stat-row">
      <div class="stat-label">${label}</div>
      <div class="stat-bar"><div class="stat-fill" style="width: ${width}%"></div></div>
      <div class="stat-val">${value}</div>
    </div>
  `;
}

function toggleShiny() {
  shiny = !shiny;
  if (currentPokemon) renderPokemon(currentPokemon);
}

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

const toastEl = document.getElementById("toast");
let toastTimer = null;
function toast(message) {
  toastEl.innerHTML = message;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2500);
}

renderTeam();

searchInput.value = "pikachu";
fetchPokemon("pikachu");
