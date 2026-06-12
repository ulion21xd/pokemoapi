const API_BASE_URL = "https://pokeapi.co/api/v2/pokemon/";
const featuredPokemon = ["pikachu", "charizard", "bulbasaur", "squirtle", "eevee", "lucario"];

const searchForm = document.querySelector("#searchForm");
const pokemonInput = document.querySelector("#pokemonInput");
const pokemonCard = document.querySelector("#pokemonCard");
const featuredList = document.querySelector("#featuredList");
const featuredTemplate = document.querySelector("#featuredTemplate");

function ajaxRequest(url, callback) {
  const xhr = new XMLHttpRequest();

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status >= 200 && xhr.status < 300) {
        callback(null, JSON.parse(xhr.responseText));
      } else {
        callback("No se pudo obtener la informacion solicitada.");
      }
    }
  };

  xhr.open("GET", url, true);
  xhr.send();
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function normalizeSearch(value) {
  return value.trim().toLowerCase();
}

function showLoading() {
  pokemonCard.innerHTML = `
    <div class="loading-state">
      <div>
        <span class="empty-state__badge">...</span>
        <h2>Cargando datos</h2>
        <p>Estamos consultando PokeAPI con AJAX.</p>
      </div>
    </div>
  `;
}

function showError(message) {
  pokemonCard.innerHTML = `
    <div class="error-state">
      <div>
        <span class="empty-state__badge">!</span>
        <h2>No encontramos ese Pokemon</h2>
        <p>${message} Revisa el nombre o prueba con un numero de la Pokedex.</p>
      </div>
    </div>
  `;
}

function renderFeaturedButtons() {
  featuredPokemon.forEach((pokemonName) => {
    const button = featuredTemplate.content.firstElementChild.cloneNode(true);
    const image = button.querySelector("img");
    const label = button.querySelector("span");

    image.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${getPokemonSpriteId(pokemonName)}.png`;
    image.alt = pokemonName;
    label.textContent = pokemonName;

    button.addEventListener("click", function () {
      pokemonInput.value = pokemonName;
      searchPokemon(pokemonName);
      setActiveFeatured(pokemonName);
    });

    featuredList.appendChild(button);
  });
}

function getPokemonSpriteId(name) {
  const ids = {
    pikachu: 25,
    charizard: 6,
    bulbasaur: 1,
    squirtle: 7,
    eevee: 133,
    lucario: 448
  };

  return ids[name];
}

function setActiveFeatured(name) {
  document.querySelectorAll(".featured-item").forEach((item) => {
    const itemName = item.querySelector("span").textContent;
    item.classList.toggle("is-active", itemName === name);
  });
}

function searchPokemon(searchTerm) {
  const pokemonName = normalizeSearch(searchTerm);

  if (!pokemonName) {
    showError("El campo de busqueda esta vacio.");
    return;
  }

  showLoading();
  ajaxRequest(`${API_BASE_URL}${pokemonName}`, function (error, data) {
    if (error) {
      showError(error);
      return;
    }

    renderPokemon(data);
  });
}

function renderPokemon(pokemon) {
  const image = pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default;
  const types = pokemon.types.map((item) => `<li>${item.type.name}</li>`).join("");
  const abilities = pokemon.abilities.map((item) => `<li>${item.ability.name.replace("-", " ")}</li>`).join("");
  const stats = pokemon.stats.map(createStatMarkup).join("");

  pokemonCard.innerHTML = `
    <article class="pokemon-detail">
      <div class="pokemon-visual">
        <span class="pokemon-number">#${String(pokemon.id).padStart(3, "0")}</span>
        <img src="${image}" alt="${pokemon.name}">
        <ul class="type-list">${types}</ul>
      </div>

      <div class="pokemon-info">
        <p class="eyebrow">Informacion publicada desde PokeAPI</p>
        <h2>${capitalize(pokemon.name)}</h2>
        <p>Datos cargados dinamicamente con AJAX: medidas, experiencia base, habilidades y estadisticas principales.</p>

        <div class="pokemon-meta">
          <div class="meta-box">
            <span>Altura</span>
            <strong>${pokemon.height / 10} m</strong>
          </div>
          <div class="meta-box">
            <span>Peso</span>
            <strong>${pokemon.weight / 10} kg</strong>
          </div>
          <div class="meta-box">
            <span>Experiencia</span>
            <strong>${pokemon.base_experience}</strong>
          </div>
        </div>

        <h3>Habilidades</h3>
        <ul class="ability-list">${abilities}</ul>

        <div class="stats">${stats}</div>
        <button class="random-button" type="button" id="randomButton">Pokemon aleatorio</button>
      </div>
    </article>
  `;

  document.querySelector("#randomButton").addEventListener("click", searchRandomPokemon);
  setActiveFeatured(pokemon.name);
}

function createStatMarkup(item) {
  const maxStat = 180;
  const value = item.base_stat;
  const percentage = Math.min((value / maxStat) * 100, 100);

  return `
    <div class="stat">
      <span class="stat__name">${item.stat.name.replace("-", " ")}</span>
      <div class="stat__bar"><span style="width: ${percentage}%"></span></div>
      <span class="stat__value">${value}</span>
    </div>
  `;
}

function searchRandomPokemon() {
  const randomId = Math.floor(Math.random() * 1025) + 1;
  pokemonInput.value = randomId;
  searchPokemon(String(randomId));
}

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();
  searchPokemon(pokemonInput.value);
});

renderFeaturedButtons();
searchPokemon("pikachu");
