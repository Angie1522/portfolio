
const languageButton = document.getElementById("language-button");
const languageMenu = document.getElementById("language-menu");

// Abrir o cerrar el menú al pulsar el botón
languageButton.addEventListener("click", function () {
    const isOpen = languageButton.getAttribute("aria-expanded") === "true";

    languageButton.setAttribute("aria-expanded", !isOpen);
    languageMenu.hidden = isOpen;
});