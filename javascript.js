document.addEventListener("DOMContentLoaded", function () {

    console.log("Smash King: JavaScript carregado com sucesso!");

    // Localiza os elementos do cardápio
    const botoesCategoria = document.querySelectorAll(".categoria");
    const produtos = document.querySelectorAll(".produto");
    const campoPesquisa = document.getElementById("campoPesquisa");
    const mensagemVazia = document.getElementById("mensagemVazia");
    const contadorProdutos = document.getElementById("contadorProdutos");

    // Se a página não tiver produtos, encerra a função
    if (produtos.length === 0) {
        return;
    }

    // Categoria inicial
    let categoriaAtual = "todos";

    // Normaliza o texto para facilitar a pesquisa
    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .trim();
    }

    // Função principal dos filtros
    function filtrarProdutos() {

        const textoDigitado = campoPesquisa
            ? normalizarTexto(campoPesquisa.value)
            : "";

        let quantidadeEncontrada = 0;

        produtos.forEach(function (produto) {

            const categoriaProduto = produto.dataset.categoria || "";

            const textoProduto = normalizarTexto(
                produto.textContent
            );

            // Verifica a categoria
            const correspondeCategoria =
                categoriaAtual === "todos" ||
                categoriaProduto === categoriaAtual;

            // Verifica o texto pesquisado
            const correspondePesquisa =
                textoProduto.includes(textoDigitado);

            // Decide se o produto será exibido
            const mostrar =
                correspondeCategoria && correspondePesquisa;

            produto.hidden = !mostrar;

            if (mostrar) {
                quantidadeEncontrada++;
            }

        });

        // Atualiza a mensagem de nenhum resultado
        if (mensagemVazia) {
            mensagemVazia.hidden = quantidadeEncontrada > 0;
        }

        // Atualiza o contador
        if (contadorProdutos) {
            contadorProdutos.textContent =
                quantidadeEncontrada +
                (quantidadeEncontrada === 1
                    ? " produto encontrado"
                    : " produtos encontrados");
        }

    }

    // Configura os botões de categoria
    botoesCategoria.forEach(function (botao) {

        botao.addEventListener("click", function () {

            // Atualiza a categoria selecionada
            categoriaAtual = botao.dataset.categoria || "todos";

            // Remove a seleção dos outros botões
            botoesCategoria.forEach(function (outroBotao) {
                outroBotao.classList.remove("ativa");
            });

            // Marca o botão clicado
            botao.classList.add("ativa");

            // Atualiza os produtos
            filtrarProdutos();

        });

    });

    // Configura a barra de pesquisa
    if (campoPesquisa) {
        campoPesquisa.addEventListener("input", function () {
            filtrarProdutos();
        });
    }

    // Exibe todos os produtos ao abrir a página
    filtrarProdutos();

});