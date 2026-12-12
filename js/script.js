/*
  PERSONALIZE AQUI:
  1. Atualize o número do WhatsApp no formato internacional: 55 + DDD + número.
     Exemplo fictício: 5521999999999 (somente números, sem +, espaços ou traços).
  2. Confira os links de portfólio e redes sociais no index.html.
*/

const CONFIG = {
  whatsappNumber: "5521990074568",
  whatsappMessage: "Olá, Jean! Conheci seu cartão digital e gostaria de conversar sobre um projeto."
};

const whatsappLink = document.querySelector("#whatsapp-link");
const shareButton = document.querySelector("#share-button");
const shareFeedback = document.querySelector("#share-feedback");
const currentYear = document.querySelector("#current-year");

function configureWhatsApp() {
  const validNumber = /^\d{12,13}$/.test(CONFIG.whatsappNumber);

  if (!validNumber || CONFIG.whatsappNumber === "5500000000000") {
    whatsappLink.href = "https://wa.me/";
    whatsappLink.addEventListener("click", (event) => {
      event.preventDefault();
      showFeedback("Configure seu número de WhatsApp no arquivo js/script.js.");
    });
    return;
  }

  const message = encodeURIComponent(CONFIG.whatsappMessage);
  whatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
}

function showFeedback(message) {
  shareFeedback.textContent = message;
  window.setTimeout(() => {
    shareFeedback.textContent = "";
  }, 4500);
}

async function shareCard() {
  const shareData = {
    title: document.title,
    text: "Conheça meu cartão digital e meus trabalhos:",
    url: window.location.href
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        showFeedback("Não foi possível abrir o compartilhamento. Copie o endereço do site.");
      }
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    showFeedback("Link do cartão copiado. Agora é só compartilhar!");
  } catch {
    showFeedback("Copie o endereço do cartão diretamente pela barra do navegador.");
  }
}

configureWhatsApp();
currentYear.textContent = new Date().getFullYear();
shareButton.addEventListener("click", shareCard);
