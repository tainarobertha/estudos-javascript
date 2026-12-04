const estoques = [
  {nome: "Mouse", estoque: 5},
  {nome: "Teclado", estoque: 3}
];

const verificando = estoques.every((estoque) => {
  return estoque.estoque > 0
});

console.log(verificando);