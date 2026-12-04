const estoqueProdutos = new Map();

estoqueProdutos.set("Celular", 1200)
estoqueProdutos.set("Monitor", 450)
estoqueProdutos.set("Mouse", 150)
estoqueProdutos.set("Tablet", 250)

function atualizarPreco(nome, novoPreco) {
  if(estoqueProdutos.has(nome)) {
   estoqueProdutos.set(nome,novoPreco);
   return "Preço atualizado com sucesso!"
  } else {
    return "O produto não foi encontrado";
  }
}

console.log(atualizarPreco("Celular", 1500))
console.log(atualizarPreco("Mesa", 3000));

console.log(estoqueProdutos);