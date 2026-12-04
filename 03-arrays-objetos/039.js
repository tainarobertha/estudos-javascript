const carrinhoDeCompras = [
  {produto: "Camiseta", preco: 50, quantidade: 2},
  {produto: "Calça", preco: 100, quantidade: 1}
]

const valorTotal = carrinhoDeCompras.reduce((acumulador,compra) => {
  return acumulador + compra.preco;
}, 0);

const verificando = carrinhoDeCompras.some((compra) => {
  return compra.preco > 100;
})

// Calculo total
console.log("--- VALOR TOTAL ---")
console.log("Somatorio:", valorTotal);

console.log("\nExiste algum produto maior que R$:100",verificando);



