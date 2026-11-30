/* ==========================
   MENU RESPONSIVO
========================== */

const menuButton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        navigation.classList.toggle("open");
        menuButton.classList.toggle("open");
    });
}

/* ==========================
   FOOTER
========================== */

const currentYear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent =
        `Última atualização: ${document.lastModified}`;
}

/* ==========================
   PRINCÍPIOS (JSON)
========================== */

const valuesContainer = document.querySelector("#values-container");

async function carregarPrincipios() {

    if (!valuesContainer) return;

    try {

        const response = await fetch("dados/sobre.json");

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const principles = await response.json();

        mostrarPrincipios(principles);

    } catch (error) {

        console.error("Erro ao carregar JSON:", error);

        valuesContainer.innerHTML = `
            <article class="value-panel">
                <h3>Informação indisponível</h3>
                <p>
                    Os princípios da Câmara de Comércio não puderam ser carregados neste momento.
                </p>
            </article>
        `;
    }
}

/* ==========================
   EXIBIR PRINCÍPIOS
========================== */

function mostrarPrincipios(principles) {

    if (!Array.isArray(principles)) {
        console.error("O JSON não contém um array válido.");
        return;
    }

    valuesContainer.innerHTML = "";

    principles.forEach(principle => {

        const card = document.createElement("article");
        card.classList.add("value-panel");

        const title = document.createElement("h3");
        title.textContent = principle.title || "Sem título";

        const description = document.createElement("p");
        description.textContent =
            principle.description || "Descrição não disponível.";

        card.appendChild(title);
        card.appendChild(description);

        valuesContainer.appendChild(card);

    });
}

/* ==========================
   INICIALIZAÇÃO
========================== */

document.addEventListener("DOMContentLoaded", () => {
    carregarPrincipios();
});