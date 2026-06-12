import { aboutData, servicesData } from "../data.js";

// Cria um card no DOM com ícone/imagem, título e descrição
function createCard({ icon, alt, title, description, avatar = false }) {
  const el = document.createElement("div");
  el.className = "card";

  const img = document.createElement("img");
  img.src = icon;
  img.alt = alt;

  
  // verifica se tem avatar para usar na seção de usuários e aplicar estilo ao card__avatar
  if (avatar) img.classList.add("card__avatar");

  const heading = document.createElement("strong");
  heading.textContent = title;

  const text = document.createElement("p");
  text.textContent = description;

  el.append(img, heading, text);
  return el;
}

// Renderiza uma lista de cards dentro do seletor
function renderCards(selector, data) {
  const container = document.querySelector(selector);
  if (!container) return;

  container.replaceChildren(...data.map(createCard));
}

// Seções que usam cards renderizados via JavaScript
const cardsSections = [
  { selector: ".about-cards", data: aboutData },
  { selector: ".service-cards", data: servicesData },
];

// Inicializa os cards das seções about e services
function initCards() {
  cardsSections.forEach(({ selector, data }) => renderCards(selector, data));
}

export { initCards, renderCards, createCard };
