const produtos = [
  {nome: "Notebook", preco: 3000},
  {nome: "Mouse", preco: 100},
  {nome: "Teclado", preco: 200}
]

// Mostrar nomes
const exibirNomes = produtos.map((produto) => {
  return produto.nome;
})

// Encontrar o produto mais caro
const produtoCaro = produtos.find((produto) => {
  return produto.preco > 100;
});

// Somátorio Geral
const somatorio = produtos.reduce((soma, produto) => {
  return soma + produto.preco;
}, 0);


console.log("---- PRODUTOS DISPONÍVEIS ----");
console.log(exibirNomes);

console.log("\n ---- PRODUTO MAIS CARO ----");
console.log(produtoCaro);

console.log("\n ---- SOMA TOTAL ---");
console.log("Valor Total:", somatorio);
