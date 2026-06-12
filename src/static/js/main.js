import { initCards } from "./components/card.js";
import { initContact } from "./sections/contact.js";

// Controla abertura/fechamento do menu mobile no header
const initMenu = () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".header-navigation");
  const icon = toggle?.querySelector("img");

  if (!toggle || !nav || !icon) return;

  // Alterna ícone e aria-label conforme estado do menu
  const updateIcon = () => {
    const isOpen = nav.classList.contains("active");

    icon.src = isOpen
      ? "/static/assets/close-menu.svg"
      : "/static/assets/open-menu.svg";

    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  };

  toggle.onclick = () => {
    nav.classList.toggle("active");
    document.body.classList.toggle("menu-open");
    updateIcon();
  };

  // Fecha o menu ao clicar em um link de navegação
  nav.querySelectorAll("a").forEach((a) => {
    a.onclick = () => {
      nav.classList.remove("active");
      document.body.classList.remove("menu-open");
      updateIcon();
    };
  });

  updateIcon();
};

// Ponto de entrada: inicializa todas as interações da página
const initApp = () => {
  initCards?.();    // cards das seções about e services
  initContact?.();  // formulário de contato
  initMenu();       // menu responsivo
};

document.addEventListener("DOMContentLoaded", initApp);
