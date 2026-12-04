const produtos = [
  {nome: "Teclado", preco: 100},
  {nome: "Mouse", preco: 50},
  {nome: "Monitor", preco: 800},
  { nome: "Headset", preco: 200 }
]

const produto = produtos.map((produto)=> {
  return produto.nome;
});

console.log(produto);