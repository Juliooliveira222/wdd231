// Ano atual
const currentYear = document.querySelector("#anoAtual");

currentYear.textContent = new Date().getFullYear();

// Última modificação
const lastModified = document.querySelector("#ultimaModificacao");

lastModified.textContent =
    `Última Modificação: ${document.lastModified}`;