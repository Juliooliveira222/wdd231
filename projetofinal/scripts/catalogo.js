const container = document.querySelector("#produtos-container");

const modal = document.querySelector("#produtoModal");

const modalContent = document.querySelector("#modal-content");

const fecharModal = document.querySelector("#fecharModal");

let produtos = [];

// =======================
// CARREGAR PRODUTOS
// =======================

async function carregarProdutos() {
    try {
        const response =
            await fetch("./data/produtos.json");

        console.log(response);

        if (!response.ok) {
            throw new Error(
        `Status: ${response.status}`
        );
    }

        produtos = await response.json();

        exibirProdutos(produtos);
    }
    catch (erro) {
        container.innerHTML = `
            <p>
                Não foi possível carregar os produtos.
            </p>
        `;

       console.error("Erro completo:", erro);
    }
}

// =======================
// EXIBIR PRODUTOS
// =======================

function exibirProdutos(listaProdutos) {

    container.innerHTML = "";

    listaProdutos.forEach(produto => {

        const card =
            document.createElement("article");

        card.classList.add("produto-card");

        card.innerHTML = `
            <img
                src="${produto.imagem}"
                alt="${produto.nome}"
                loading="lazy">

            <h3>
                ${produto.nome}
            </h3>

            <p>
                Categoria:
                ${produto.categoria}
            </p>

            <p>
                Material:
                ${produto.material}
            </p>

            <p>
                R$ ${produto.preco.toFixed(2)}
            </p>

            <button
                class="detalhes-btn"
                data-id="${produto.id}">
                Ver Detalhes
            </button>

            <button
                class="favorito-btn"
                data-id="${produto.id}">
                ❤️ Favoritar
            </button>
        `;

        container.appendChild(card);
    });

    configurarBotoes();
}

// =======================
// MODAL
// =======================

function configurarBotoes() {

    document
        .querySelectorAll(".detalhes-btn")
        .forEach(botao => {

            botao.addEventListener("click", () => {

                const id =
                    Number(botao.dataset.id);

                const produto =
                    produtos.find(
                        p => p.id === id
                    );

                modalContent.innerHTML = `
                    <h2>
                        ${produto.nome}
                    </h2>

                    <img
                        src="${produto.imagem}"
                        alt="${produto.nome}">

                    <p>
                        Categoria:
                        ${produto.categoria}
                    </p>

                    <p>
                        Material:
                        ${produto.material}
                    </p>

                    <p>
                        Cor:
                        ${produto.cor}
                    </p>

                    <p>
                        Preço:
                        R$ ${produto.preco.toFixed(2)}
                    </p>

                    <p>
                        ${produto.descricao}
                    </p>
                `;

                modal.showModal();
            });
        });

    document
        .querySelectorAll(".favorito-btn")
        .forEach(botao => {

            botao.addEventListener("click", () => {

                const id =
                    Number(botao.dataset.id);

                adicionarFavorito(id);
            });
        });
}

if (fecharModal) {
    fecharModal.addEventListener("click", () => {
        modal.close();
    });
}

// =======================
// FAVORITOS
// =======================

function adicionarFavorito(id) {

    let favoritos =
        JSON.parse(
            localStorage.getItem("favoritos")
        ) || [];

    if (!favoritos.includes(id)) {

        favoritos.push(id);

        localStorage.setItem(
            "favoritos",
            JSON.stringify(favoritos)
        );

        atualizarFavoritos();
    }
}

function atualizarFavoritos() {

    const favoritos =
        JSON.parse(
            localStorage.getItem("favoritos")
        ) || [];

    const contador =
        document.querySelector(
            "#contador-favoritos"
        );

    contador.textContent =
        `Você possui ${favoritos.length} produto(s) favorito(s).`;
}

// =======================
// FILTROS
// =======================

document
    .querySelectorAll("[data-category]")
    .forEach(botao => {

        botao.addEventListener("click", () => {

            const categoria =
                botao.dataset.category;

            if (categoria === "Todos") {

                exibirProdutos(produtos);

                return;
            }

            const filtrados =
                produtos.filter(
                    produto =>
                        produto.categoria === categoria
                );

            exibirProdutos(filtrados);
        });
    });

// =======================
// FOOTER
// =======================

document.querySelector(
    "#currentyear"
).textContent =
    new Date().getFullYear();

document.querySelector(
    "#lastModified"
).textContent =
    `Última atualização: ${document.lastModified}`;

// =======================
// INICIAR
// =======================

carregarProdutos();

atualizarFavoritos();