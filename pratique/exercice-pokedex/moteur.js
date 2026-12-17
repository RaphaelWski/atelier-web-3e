const API_BASE = "https://tyradex.app/api/v1/pokemon/";

const searchInput = document.getElementById("search-input");
const searchBtn   = document.getElementById("search-btn");
const randomBtn   = document.getElementById("random-btn");
const resultBox   = document.getElementById("result");

const MAX_DEX = 1025;
let currentId = null;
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
  if (!raw) { renderMessage("⌨️ Tape d'abord un nom (ex : <b>dracaufeu</b>) ou un numéro !"); return; }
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

    // Tyradex peut renvoyer HTTP 200 même quand le Pokémon est introuvable.
    if (!response.ok || data.status === 404 || !data.pokedex_id) {
      throw new Error("Pokémon introuvable");
    }

    currentId = data.pokedex_id;
    currentPokemon = data;
    renderPokemon(data);
  } catch (err) {
    renderMessage(`😢 <b>${err.message || "Erreur réseau"}</b> !<br/>Vérifie l'orthographe (en français si possible).`);
  }
}

function renderPokemon(pokemon) {
  const typesHtml = (pokemon.types || []).map((type) =>
    `<span class="type-chip" style="--chip-color: ${colorOf(type.name)}">${type.name}</span>`
  ).join("");

  const sprite = pokemon.sprites.regular || pokemon.sprites.shiny;

  resultBox.innerHTML = `
    <div class="pokemon-card" style="--type: ${colorOf((pokemon.types || [{}])[0]?.name || "normal")}">
      <div class="num">N° ${String(pokemon.pokedex_id).padStart(3, "0")}</div>

      ${sprite ? `<img class="sprite" src="${sprite}" alt="${pokemon.name.fr}" />` : ""}

      <h2 class="name"><span class="name-fr">${pokemon.name.fr}</span>
        <span class="name-en">${pokemon.name.en || ""}</span>
      </h2>

      <div class="types">${typesHtml}</div>

      <div class="infos">${infosPokemon(pokemon)}</div>

      <div class="card-actions">
        <div class="nav-btns">
          <button id="prev-btn" class="btn small ghost">← Précédent</button>
          <button id="next-btn" class="btn small ghost">Suivant →</button>
        </div>
        <button id="catch-btn" class="btn small catch">🎯 Attraper !</button>
      </div>
    </div>
  `;

  document.getElementById("prev-btn").addEventListener("click", () => {
    if (currentId > 1) fetchPokemon(currentId - 1);
    else alert("C'est le premier Pokémon !");
  });
  document.getElementById("next-btn").addEventListener("click", () => {
    if (currentId < MAX_DEX) fetchPokemon(currentId + 1);
    else alert("C'est le dernier Pokémon !");
  });
  document.getElementById("catch-btn").addEventListener("click", catchIt);
}

function renderLoading() {
  resultBox.innerHTML = `<div class="msg-box">⏳ On appelle l'API…</div>`;
}

function renderMessage(html) {
  resultBox.innerHTML = `<div class="msg-box error">${html}</div>`;
}

const TEAM_KEY = "pokedex-equipe";

function loadTeam() {
  try { return JSON.parse(localStorage.getItem(TEAM_KEY)) || []; }
  catch (error) {
    console.error("Impossible de lire l'équipe :", error);
    return [];
  }
}

function catchIt() {
  if (!currentPokemon) return;
  const team = loadTeam();
  const slot = {
    id: currentPokemon.pokedex_id,
    name: currentPokemon.name.fr,
    img: currentPokemon.sprites.regular || currentPokemon.sprites.shiny || "",
  };
  if (team.some((p) => p.id === slot.id)) { alert("Il est déjà dans ton équipe ! 🎾"); return; }
  if (team.length >= 6) { alert("Équipe pleine ! (6 max, comme le jeu) 🧢"); return; }
  team.push(slot);
  localStorage.setItem(TEAM_KEY, JSON.stringify(team));
  renderTeam();
}

function renderTeam() {
  const team = loadTeam();
  const grid = document.getElementById("team");
  const empty = document.getElementById("team-empty");

  empty.hidden = team.length > 0;
  grid.innerHTML = "";

  team.forEach((pokemon, index) => {
    const slot = document.createElement("div");
    slot.className = "team-slot";

    const image = document.createElement("img");
    image.src = pokemon.img;
    image.alt = pokemon.name;

    const name = document.createElement("span");
    name.textContent = pokemon.name;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Retirer";
    removeButton.addEventListener("click", () => {
      team.splice(index, 1);
      localStorage.setItem(TEAM_KEY, JSON.stringify(team));
      renderTeam();
    });

    slot.append(image, name, removeButton);
    grid.append(slot);
  });
}

renderTeam();

if (typeof pokemonDeDepart === "undefined" || typeof infosPokemon !== "function") {
  console.error("Vérifie le code dans script.js.");
  renderMessage("⚠️ Vérifie le code dans <b>script.js</b>, enregistre et actualise la page.");
} else {
  searchInput.value = pokemonDeDepart;
  fetchPokemon(pokemonDeDepart);
}
