const produtos = [
  {
    nome: "Bike",
    preco: 857
  },

  {
    nome: "Capacete",
    preco: 150,
  },

  {
    nome: "Tenis",
    preco: 100
  }
]

const precos = produtos.filter(({preco})=> {
  return preco > 100
});

console.log(precos);