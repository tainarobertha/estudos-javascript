const estoqueLoja = new Map();

estoqueLoja.set("Arroz", 10);
estoqueLoja.set("Feijão", 20);
estoqueLoja.set("Macarrão", 5);

function verificarEstoque(nome) {
  if (estoqueLoja.has(nome)) {
    const quantidade = estoqueLoja.get(nome);

    if (quantidade === 0) {
      return `O produto ${nome} está com o estoque zerado!`;
    } else {
      return `O produto ${nome} está no estoque. Quantidade disponível: ${quantidade}`;
    }

  } else {
    return "O produto não foi encontrado!";
  }
}

console.log(verificarEstoque("Arroz"));
console.log(verificarEstoque("Feijão"));
console.log(verificarEstoque("Molho de Tomate"));

// Quantidade de produtos cadastrados
console.log("Quantidade de produtos:",estoqueLoja.size);