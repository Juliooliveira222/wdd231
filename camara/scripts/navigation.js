const currentYear = document.querySelector("#currentYear");
const lastModified = document.querySelector("#lastModified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {

    const data = new Date(document.lastModified);

    const dataFormatada =
        data.toLocaleDateString("pt-BR");

    const horaFormatada =
        data.toLocaleTimeString("pt-BR");

    lastModified.textContent =
        `Última atualização: ${dataFormatada} ${horaFormatada}`;
}