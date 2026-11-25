
// ==========================================
// 1. LISTA DE PRODUTOS
// ==========================================

const produtos = [
    {
        nome: "Samsung Galaxy A15",
        categoria: "Celular",
        marca: "Samsung",
        preco: 1000
    },
    {
        nome: "iPhone 13",
        categoria: "Celular",
        marca: "Apple",
        preco: 3000
    },
    {
        nome: "Lenovo IdeaPad",
        categoria: "Notebook",
        marca: "Lenovo",
        preco: 2500
    },
    {
        nome: "iPad 10",
        categoria: "Tablet",
        marca: "Apple",
        preco: 2000
    },
    {
        nome: "Acer Aspire 5",
        categoria: "Notebook",
        marca: "Acer",
        preco: 3500
    }
];


// ==========================================
// 2. CALCULAR DESCONTO
// ==========================================

function calcularDesconto(preco, desconto = 10) {
    return preco - (preco * desconto / 100);
}


// ==========================================
// 3. CLASSIFICAR PREÇOS
// ==========================================

function classificarPreco(preco) {

    if (preco < 1500) {
        return "barato";

    } else if (preco <= 3000) {
        return "medio";

    } else {
        return "caro";
    }
}


// ==========================================
// 4. ANALISAR PRODUTOS COM MAP
// ==========================================

const produtosAnalisados = produtos.map(function(produto) {

    const precoFinal = calcularDesconto(produto.preco);

    return {
        ...produto,
        precoFinal: precoFinal,
        classificacao: classificarPreco(precoFinal)
    };

});


// ==========================================
// 5. FILTRAR PRODUTOS BARATOS
// ==========================================

const produtosBaratos = produtosAnalisados.filter(function(produto) {
    return produto.classificacao === "barato";
});


// ==========================================
// 6. SOMAR VALORES COM REDUCE
// ==========================================

const valorTotal = produtos.reduce(function(total, produto) {
    return total + produto.preco;
}, 0);

const totalComDesconto = produtosAnalisados.reduce(function(total, produto) {
    return total + produto.precoFinal;
}, 0);


// ==========================================
// 7. SELECIONAR ELEMENTOS DO HTML
// ==========================================

const areaResultado = document.querySelector("#resultado");
const areaResumo = document.querySelector("#resumo");
const areaProdutosBaratos = document.querySelector("#produtos-baratos");

const textoQuantidadeBaratos = document.querySelector("#quantidade-baratos");
const campoPesquisa = document.querySelector("#pesquisa");
const filtroCategoria = document.querySelector("#filtro-categoria");
const ordenacao = document.querySelector("#ordenacao");
const contadorProdutos = document.querySelector("#contador-produtos");


// ==========================================
// 8. FORMATAR PREÇOS
// ==========================================

function formatarPreco(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// ==========================================
// 9. CRIAR FILTROS DE CATEGORIA
// ==========================================

function carregarCategorias() {

    const categorias = [...new Set(
        produtos.map(function(produto) {
            return produto.categoria;
        })
    )];

    categorias.forEach(function(categoria) {

        const opcao = document.createElement("option");

        opcao.value = categoria;
        opcao.textContent = categoria;

        filtroCategoria.appendChild(opcao);

    });

}


// ==========================================
// 10. CRIAR CARD DE PRODUTO
// ==========================================

function criarCardProduto(produto) {

    const card = document.createElement("article");

    card.classList.add("produto-card", produto.classificacao);

    const imagem = document.createElement("div");
    imagem.classList.add("produto-imagem");

    const categoriaVisual = document.createElement("span");
    categoriaVisual.textContent = produto.categoria;

    imagem.appendChild(categoriaVisual);

    const conteudo = document.createElement("div");
    conteudo.classList.add("produto-conteudo");

    const marca = document.createElement("span");
    marca.classList.add("produto-marca");
    marca.textContent = produto.marca;

    const titulo = document.createElement("h3");
    titulo.textContent = produto.nome;

    const categoria = document.createElement("p");
    categoria.classList.add("produto-categoria");
    categoria.textContent = produto.categoria;

    const precoAntigo = document.createElement("p");
    precoAntigo.classList.add("preco-antigo");
    precoAntigo.textContent = formatarPreco(produto.preco);

    const precoFinal = document.createElement("strong");
    precoFinal.classList.add("preco-final");
    precoFinal.textContent = formatarPreco(produto.precoFinal);

    const desconto = document.createElement("span");
    desconto.classList.add("desconto");
    desconto.textContent = "10% OFF";

    const classificacao = document.createElement("span");
    classificacao.classList.add("classificacao");
    classificacao.classList.add(produto.classificacao);

    classificacao.textContent =
        produto.classificacao === "barato" ? "Preço baixo" :
        produto.classificacao === "medio" ? "Preço médio" :
        "Preço alto";

    const linhaPreco = document.createElement("div");
    linhaPreco.classList.add("linha-preco");

    linhaPreco.append(precoFinal, desconto);

    conteudo.append(
        marca,
        titulo,
        categoria,
        precoAntigo,
        linhaPreco,
        classificacao
    );

    card.append(imagem, conteudo);

    return card;

}


// ==========================================
// 11. MOSTRAR PRODUTOS NA TELA
// ==========================================

function mostrarProdutos(lista) {

    areaResultado.innerHTML = "";

    if (lista.length === 0) {

        const mensagem = document.createElement("div");

        mensagem.classList.add("mensagem-vazia");

        mensagem.textContent =
            "Nenhum produto encontrado. Tente outra pesquisa.";

        areaResultado.appendChild(mensagem);

        return;
    }

    lista.forEach(function(produto) {

        areaResultado.appendChild(criarCardProduto(produto));

    });

}


// ==========================================
// 12. PESQUISAR E FILTRAR PRODUTOS
// ==========================================

function filtrarProdutos() {

    const pesquisa = campoPesquisa.value.toLowerCase().trim();

    const categoriaSelecionada = filtroCategoria.value;

    let listaFiltrada = produtosAnalisados.filter(function(produto) {

        const correspondePesquisa =
            produto.nome.toLowerCase().includes(pesquisa) ||
            produto.marca.toLowerCase().includes(pesquisa);

        const correspondeCategoria =
            categoriaSelecionada === "todos" ||
            produto.categoria === categoriaSelecionada;

        return correspondePesquisa && correspondeCategoria;

    });


    // Ordenar produtos

    if (ordenacao.value === "menor") {

        listaFiltrada.sort(function(a, b) {
            return a.precoFinal - b.precoFinal;
        });

    } else if (ordenacao.value === "maior") {

        listaFiltrada.sort(function(a, b) {
            return b.precoFinal - a.precoFinal;
        });

    } else if (ordenacao.value === "nome") {

        listaFiltrada.sort(function(a, b) {
            return a.nome.localeCompare(b.nome);
        });

    }

    mostrarProdutos(listaFiltrada);

    contadorProdutos.textContent =
        "Exibindo " + listaFiltrada.length +
        " de " + produtos.length + " produtos.";

}


// ==========================================
// 13. MOSTRAR PRODUTOS BARATOS
// ==========================================

function mostrarProdutosBaratos() {

    areaProdutosBaratos.innerHTML = "";

    produtosBaratos.forEach(function(produto) {

        areaProdutosBaratos.appendChild(criarCardProduto(produto));

    });

    textoQuantidadeBaratos.textContent =
        produtosBaratos.length +
        " produto(s) encontrado(s) com classificação de preço baixo.";

}


// ==========================================
// 14. MOSTRAR RESUMO DO CATÁLOGO
// ==========================================

function mostrarResumo() {

    areaResumo.innerHTML = "";

    const resumoItens = [
        {
            titulo: "Produtos cadastrados",
            valor: produtos.length,
            descricao: "Total disponível"
        },
        {
            titulo: "Valor total",
            valor: formatarPreco(valorTotal),
            descricao: "Sem descontos"
        },
        {
            titulo: "Total com desconto",
            valor: formatarPreco(totalComDesconto),
            descricao: "Com 10% de desconto"
        },
        {
            titulo: "Produtos baratos",
            valor: produtosBaratos.length,
            descricao: "Preços abaixo de R$ 1.500"
        }
    ];

    resumoItens.forEach(function(item) {

        const card = document.createElement("div");
        card.classList.add("resumo-card");

        const titulo = document.createElement("span");
        titulo.textContent = item.titulo;

        const valor = document.createElement("strong");
        valor.textContent = item.valor;

        const descricao = document.createElement("small");
        descricao.textContent = item.descricao;

        card.append(titulo, valor, descricao);

        areaResumo.appendChild(card);

    });

}


// ==========================================
// 15. ATIVAR EVENTOS DOS FILTROS
// ==========================================

campoPesquisa.addEventListener("input", filtrarProdutos);

filtroCategoria.addEventListener("change", filtrarProdutos);

ordenacao.addEventListener("change", filtrarProdutos);


// ==========================================
// 16. INICIAR CATÁLOGO
// ==========================================

carregarCategorias();

mostrarResumo();

filtrarProdutos();

mostrarProdutosBaratos();


// ==========================================
// 17. TESTAR FUNÇÕES NO CONSOLE
// ==========================================

console.log("Produtos analisados:", produtosAnalisados);

console.log("Produtos baratos:", produtosBaratos);

console.log("Valor total:", formatarPreco(valorTotal));

console.log("Total com desconto:", formatarPreco(totalComDesconto));

console.log("Teste de desconto:", calcularDesconto(100));

console.log("Teste de classificação:", classificarPreco(900));
