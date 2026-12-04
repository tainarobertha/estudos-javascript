const produtos = new Map();

produtos.set("Arroz", 25);
produtos.set("Feijão", 10);
produtos.set("Macarrão", 8);

function buscarProduto(nome) {
  if(produtos.has(nome)) {
    return produtos.get(nome);
  } else {
    return "Produto não encontrado!"
  }
}

console.log(buscarProduto("Arroz"));
console.log(buscarProduto("Leite"))