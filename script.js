// script.js — Harry Potter characters via HP-API
const Personajes = document.getElementById("Personajes");

// API endpoint (todos los personajes)
const API_URL = "https://hp-api.onrender.com/api/characters";

// Util: fallback image
const FALLBACK = "https://via.placeholder.com/300x360.png?text=No+Image";

// Petición principal y render
const fetchData = async () => {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();


    const withImages = data.filter(c => c.image && c.image.trim() !== "");
    const subset = withImages.slice(0, 15);

    printData(subset);
  } catch (error) {
    console.error("Error fetching HP characters:", error);
    Personajes.innerHTML = `<p style="color:#fff;padding:12px">Error al cargar personajes. Revisa la consola.</p>`;
  }
};


const printData = (characters) => {
  Personajes.innerHTML = ""; 
  characters.forEach(ch => {
    const { name = "N/D", house = "N/D", actor = "N/D", image = "" } = ch;

    const article = document.createElement("article");
    article.className = "Personaje-card";

    const img = document.createElement("img");
    img.alt = name;
    img.src = image || FALLBACK;

    // Si la imagen falla, ponemos fallback
    img.onerror = () => {
      img.onerror = null;
      img.src = FALLBACK;
    };

    const title = document.createElement("h2");
    title.textContent = name;

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `Casa: ${house || "N/D"}`;

    const small = document.createElement("div");
    small.className = "small";
    small.textContent = `Actor/Actriz: ${actor || "N/D"}`;

    const btn = document.createElement("button");
    btn.className = "ver-mas";
    btn.type = "button";
    btn.textContent = "Ver más";
    // NO añadimos funcionalidad al botón por ahora

    article.append(img, title, meta, small, btn);
    Personajes.appendChild(article);
  });
};

// Ejecuta
fetchData();
