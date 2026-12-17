/* ============================================================
   Mon Pokédex — exercice à compléter
   (script.js est le fichier de travail : lis les TODO !)
   ============================================================ */

/* L'API Tyradex accepte les noms FRANÇAIS, accents compris gérés. */
const API_BASE = "https://tyradex.app/api/v1/pokemon/";

/* Les éléments de la page */
const searchInput = document.getElementById("search-input");
const searchBtn   = document.getElementById("search-btn");
const randomBtn   = document.getElementById("random-btn");
const resultBox   = document.getElementById("result");

/* La variable qui mémorise le numéro du Pokémon affiché.
   → utile pour la mission ② (précédent / suivant) */
let currentId = null;
let currentPokemon = null; // données du Pokémon affiché (mission ③)

/* Les couleurs des types (par nom français) — déjà tout prêt 🎨 */
const TYPE_COLORS = {
  fe: "#ef4444", eau: "#3b82f6", plante: "#22c55e", electrik: "#eab308",
  psy: "#ec4899", glace: "#38bdf8", dragon: "#6366f1", tenebres: "#9333ea",
  fee: "#f472b6", insecte: "#a3e635", roche: "#b45309", sol: "#d97706",
  vol: "#60a5fa", poison: "#a855f7", acier: "#94a3b8", combat: "#f97316",
  normal: "#9ca3af", spectre: "#8b5cf6", stellar: "#facc15",
};
const colorOf = (t) => TYPE_COLORS[t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")] || "#9ca3af";

/* 1. La recherche fonctionne déjà : ne rien casser ici (sauf si tu veux !) */
searchBtn.addEventListener("click", doSearch);
searchInput.addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });
randomBtn.addEventListener("click", () => fetchPokemon(Math.floor(Math.random() * 151) + 1));

function doSearch() {
  const raw = searchInput.value.trim();
  if (!raw) { renderMessage("⌨️ Tape d'abord un nom (ex : <b>dracaufeu</b>) ou un numéro !"); return; }
  // on retire les accents pour être sûrs : « évoli » == « evoli »
  fetchPokemon(raw.normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
}

/* 2. La grande fonction : parler à l'API avec fetch + .then() */
function fetchPokemon(idOrName) {
  renderLoading();

  fetch(API_BASE + encodeURIComponent(String(idOrName)))
    .then((response) => response.json())
    .then((data) => {
      // Tyradex répond HTTP 200 même pour un introuvable :
      // il met "status": 404 dans la réponse JSON à vérifier.
      if (data.status === 404 || !data.pokedex_id) {
        throw new Error("Pokémon introuvable");
      }
      currentId = data.pokedex_id; // on note son numéro pour la mission ②
      currentPokemon = data;       // et ses données pour la mission ③
      renderPokemon(data);
    })
    .catch((err) => {
      renderMessage(`😢 <b>${err.message || "Erreur réseau"}</b> !<br/>Vérifie l'orthographe (en français si possible).`);
    });
}

/* ============================================================
   3. AFFICHER LE POKÉMON — C'EST ICI QUE TU INTERVIENS ! 🔧
   ============================================================ */
function renderPokemon(pokemon) {
  const typesHtml = (pokemon.types || []).map((t) =>
    `<span class="type-chip" style="--chip-color: ${colorOf(t.name)}">${t.name}</span>`
  ).join("");

  // ===== TODO ① : LES STATISTIQUES =====
  // pokemon.stats est un objet :  { hp, atk, def, spe_atk, spe_def, vit }
  // Fabrique une liste de barres, par exemple :
  //   <div class="stat-row">
  //     <div class="stat-label">PV</div>
  //     <div class="stat-bar"><div class="stat-fill" style="width:...%"></div></div>
  //     <div class="stat-val">45</div>
  //   </div>
  // (la largeur d'une barre = valeur / 255 * 100, approchée)
  const statsHtml = ""; // ← À TOI DE JOUER ✍️

  // ===== TODO ② : PRÉCÉDENT / SUIVANT =====
  // Construis deux boutons qui appellent fetchPokemon(currentId - 1)
  // et fetchPokemon(currentId + 1). Classe : .btn.small.ghost
  // ⚠️ Précède : il n'existe pas de Pokémon avant le n° 1 !
  const navBtnsHtml = ""; // ← À TOI DE JOUER ✍️

  // ===== TODO ③ : ATTRAPER ! =====
  // La fonction catchIt(), loadTeam() et renderTeam() sont déjà écrites
  // EN BAS de ce fichier. Ajoute ici un bouton qui appelle catchIt().
  // Classe conseillée : .btn.small.catch
  const catchHtml = ""; // ← À TOI DE JOUER ✍️

  const sprite = pokemon.sprites.regular || pokemon.sprites.shiny;

  resultBox.innerHTML = `
    <div class="pokemon-card" style="--type: ${colorOf((pokemon.types || [{}])[0]?.name || "normal")}">
      <div class="num">N° ${String(pokemon.pokedex_id).padStart(3, "0")}</div>

      ${sprite ? `<img class="sprite" src="${sprite}" alt="${pokemon.name.fr}" />` : ""}

      <h2 class="name"><span class="name-fr">${pokemon.name.fr}</span>
        <span class="name-en">${pokemon.name.en || ""}</span>
      </h2>

      <div class="types">${typesHtml}</div>

      <div class="stats">${statsHtml}</div>      <!-- mission ① -->

      <div class="card-actions">
        <div class="nav-btns">${navBtnsHtml}</div> <!-- mission ② -->
        ${catchHtml}                              <!-- mission ③ -->
      </div>
    </div>
  `;
}

/* Rien à modifier ci-dessous (sauf si tu es gourmand 😄) */

function renderLoading() {
  resultBox.innerHTML = `<div class="msg-box">⏳ On appelle l'API…</div>`;
}

function renderMessage(html) {
  resultBox.innerHTML = `<div class="msg-box error">${html}</div>`;
}

/* ---- base de la mission ③ : l'équipe (déjà écrite !) ---- */
const TEAM_KEY = "pokedex-equipe";

function loadTeam() {
  try { return JSON.parse(localStorage.getItem(TEAM_KEY)) || []; }
  catch { return []; }
}

function catchIt() {
  if (!currentPokemon) return; // pas encore de Pokémon affiché ?
  const team = loadTeam();
  const slot = {
    id: currentPokemon.pokedex_id,
    name: currentPokemon.name.fr,
    img: currentPokemon.sprites.regular || "",
  };
  if (team.some((p) => p.id === slot.id)) { alert("Il est déjà dans ton équipe ! 🎾"); return; }
  if (team.length >= 6) { alert("Équipe pleine ! (6 max, comme le jeu) 🧢"); return; }
  team.push(slot);
  localStorage.setItem(TEAM_KEY, JSON.stringify(team));
  renderTeam();
}

function renderTeam() {
  // ⚠️ petite mission bonus : affiche ici les Pokémon de loadTeam()
  // sous forme de mini-cartes, par exemple une grille d'images.
  // L'HTML est déjà prête : ajoute une <section id="team-section">
  // dans index.html si tu veux un cadre pour l'afficher !
}

/* Démarrage : un exemple dès l'ouverture (pas de page vide !) 🐣 */
searchInput.value = "pikachu";
fetchPokemon("pikachu");
