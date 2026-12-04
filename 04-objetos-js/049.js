const produto = {
  nome: "Televisão",
  preco: 4000,
  categoria: "Eletrodomésticos"
};

function exibirProduto ({nome, preco}) {
  console.log("Nome:",nome);
  console.log("Preço:",preco)
}
exibirProduto(produto);