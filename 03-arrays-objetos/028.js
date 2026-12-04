const produtos = [
  {nome: "Notebook", preco: 3000},
  {nome: "MousePad", preco: 30},
  {nome: "Teclado", preco: 200}
];

const buscar = produtos.find((produto) => {
  return produto.nome === "MousePad";
});

console.log(buscar);