const pokedex = document.getElementById("pokedex");
const url = "https://pokeapi.co/api/v2/pokemon?limit=12&offset=0";

// Mapeo de tipos a tus clases CSS (añade/ajusta si tienes más clases)
const typeMap = {
  grass: "planta",
  poison: "veneno",
  fire: "fuego",
  water: "agua",
  bug: "bicho",
  flying: "volador",
  normal: "normal",
  electric: "electrico",
  rock: "roca",
  ground: "tierra",
  psychic: "psiquico",
  ice: "hielo",
  dragon: "dragon",
  fairy: "hada",
  fighting: "lucha",
  ghost: "fantasma",
  steel: "acero",
  dark: "siniestro"
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Obtiene lista y luego cada detalle
const fetchData = async () => {
  try {
    const res = await fetch(url);
    const data = await res.json();
    data.results.forEach((p) => fetchPokemon(p.url));
  } catch (error) {
    console.error("Error fetching list:", error);
  }
};

const fetchPokemon = async (pokeUrl) => {
  try {
    const res = await fetch(pokeUrl);
    const pokemon = await res.json();
    printPokemon(pokemon);
  } catch (error) {
    console.error("Error fetching pokemon:", error);
  }
};

const printPokemon = (pokemon) => {
  const article = document.createElement("article");
  article.classList.add("pokemon-card");

  // Imagen (fallback a artwork si front_default es null)
  const img = document.createElement("img");
  img.src =
    pokemon.sprites.front_default ||
    (pokemon.sprites.other &&
      pokemon.sprites.other["official-artwork"] &&
      pokemon.sprites.other["official-artwork"].front_default) ||
    "";
  img.alt = pokemon.name;

  // Título con número
  const title = document.createElement("h2");
  title.textContent = `#${pokemon.id.toString().padStart(3, "0")} ${capitalize(
    pokemon.name
  )}`;

  article.append(img, title);

  // Tipos
  const typesContainer = document.createElement("div");
  pokemon.types.forEach((t) => {
    const span = document.createElement("span");
    const cssClass = typeMap[t.type.name] || t.type.name;
    span.classList.add("tipo", cssClass);
    // Mostrar el nombre en mayúscula: ejemplo "Planta"
    span.textContent = capitalize(cssClass);
    typesContainer.appendChild(span);
  });
  article.appendChild(typesContainer);

  // Stats: altura y peso 
  const stats = document.createElement("div");
  stats.classList.add("stats");

  const heightMeters = (pokemon.height / 10).toFixed(1); // decímetros -> m
  const weightKg = (pokemon.weight / 10).toFixed(1); // hectogramos -> kg

  const heightEl = document.createElement("p");
  heightEl.classList.add("stat");
  heightEl.textContent = `Altura: ${heightMeters} m`;

  const weightEl = document.createElement("p");
  weightEl.classList.add("stat");
  weightEl.textContent = `Peso: ${weightKg} kg`;

  stats.append(heightEl, weightEl);
  article.appendChild(stats);

  // Botón "Ver más" que no hace nada
  const btn = document.createElement("button");
  btn.type = "button";
  btn.classList.add("ver-mas");
  btn.textContent = "Ver más";

  article.appendChild(btn);

  pokedex.appendChild(article);
};

fetchData();
