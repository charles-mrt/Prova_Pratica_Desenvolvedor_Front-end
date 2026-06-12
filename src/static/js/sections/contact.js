// Inicializa o formulário de contato
function initContact() {
  const form = document.getElementById("contact-form");
  const successMessage = document.getElementById("success-message");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    form.reset();

    // Exibe mensagem de sucesso por 2 segundos
    if (successMessage) {
      successMessage.classList.add("active");
      successMessage.textContent = "Mensagem enviada com sucesso!";
      setTimeout(() => {
        successMessage.classList.remove("active");
        successMessage.textContent = "";
      }, 2000);
    }
  });
}

export { initContact };
