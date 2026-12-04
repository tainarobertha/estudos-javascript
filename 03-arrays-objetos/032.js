const produtos = [
  {nome: "Notebook", estoque: 0},
  {nome: "Mouse", estoque: 10}
]

const verificador = produtos.some((produto) => {
  return produto.estoque > 0;
})

console.log(verificador);