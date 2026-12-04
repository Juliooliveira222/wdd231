import { locais } from "../data/locais.mjs";

const container = document.querySelector("#locais-container");

locais.forEach((local) => {
    const card = document.createElement("article");
    console.log(local.descricao);

    card.classList.add("card");

    card.innerHTML = `
    <h2>${local.nome}</h2>

    <figure>
        <img
            src="${local.imagem}"
            alt="${local.nome}"
            loading="lazy">
    </figure>

    <address>
        ${local.endereco}
    </address>

    <p>
        ${local.descricao}
    </p>

    <button>
        Saiba Mais
    </button>
`;


    container.appendChild(card);
});

const visitMessage = document.querySelector("#visit-message");

const lastVisit = localStorage.getItem("ultima-visita");

const currentDate = Date.now();

if (!lastVisit) {
    visitMessage.textContent =
    "Bem-vindo! Entre em contato conosco caso tenha alguma dúvida.";
}
else {
    const difference =
        currentDate - Number(lastVisit);

    const days =
        Math.floor(difference / 86400000);

    const diferencaMs =
    currentDate - Number(lastVisit);

if (diferencaMs < 86400000)
    {
    visitMessage.textContent =
        "Já voltou? Que legal!";
    }
    
    else if (days === 1) {
        visitMessage.textContent =
            "Sua última visita foi há 1 dia.";
    }
    else {
        visitMessage.textContent =
            `Sua última visita foi há ${days} dias.`;
    }
}

localStorage.setItem(
    "ultima-visita",
    currentDate
);

const currentYear =
    document.querySelector("#currentyear");

currentYear.textContent =
    new Date().getFullYear();


const lastModified =
    document.querySelector("#lastModified");

lastModified.textContent =
    `Última atualização: ${document.lastModified}`;


const menuButton =
    document.querySelector("#menu");

const navigation =
    document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuButton.classList.toggle("open");
});

