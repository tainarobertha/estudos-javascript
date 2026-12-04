// Sistema de Produtos
const sistemaProdutos = [
  {
    nome: "Smartphone Galaxy",
    preco: 1500,
    setor: "Eletrônicos",
    disponivel: true
  },

  {
    nome: "Notebook",
    preco: 3200,
    setor: "Eletrônicos",
    disponivel: false
  },

  {
    nome: "Teclado Mecânico",
    preco: 250,
    setor: "Periféricos",
    disponivel: true
  },

  {
    nome: "Mouse Gamer",
    preco: 120,
    setor: "Periféricos",
    disponivel: true
  }
];

// Mostrar Produtos
function exibirProdutos () {
  sistemaProdutos.forEach((produtos)=> {
    console.log("Nome",produtos.nome);
    console.log("Preço:",produtos.preco);
    console.log("Setor:",produtos.setor);
    console.log("Disponível:",produtos.disponivel);
    console.log("--------");
  });
 
}
exibirProdutos();

// Localizar produto pelo nome
function localizarProduto(nome) {
  const ProdutoEncontrado = sistemaProdutos.find((produto)=> {
    return produto.nome === nome;
  });
  if(ProdutoEncontrado) {
    console.log("Produto encontrado!");
    console.log("Nome:",ProdutoEncontrado.nome);
    console.log("Preço:",ProdutoEncontrado.preco);
    console.log("Setor:",ProdutoEncontrado.setor);
    console.log("Disponível:",ProdutoEncontrado.disponivel);
  } else {
    console.log("Produto não encontrado!");
  }
}
console.log("\n-- VERIFICANDO PRODUTO --");
localizarProduto("Notebook");

// Produtos acima de R$100
function produtoAcima100() {
  const produtoAcimaDe100 = sistemaProdutos.filter((valor)=> {
    return valor.preco > 100;
  });
  console.log(produtoAcimaDe100)
}
console.log("\n-- PRODUTOS ACIMA DE R$100 --")
produtoAcima100();

// Uso de destructuring em um produto
const [, , , quartoProduto] = sistemaProdutos
const {nome, preco, setor, disponivel} = quartoProduto;

console.log("\n -- Destructuring Produto --")
console.log("Nome:",nome);
console.log("Preço:",preco);
console.log("Setor:",setor);
console.log("Disponível:",disponivel);