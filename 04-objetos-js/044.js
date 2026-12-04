const produtos = [
  {
    nome: "Notebook",
    preco: 3000,
    catogoria: "Eletrônicos",
    disponivel: true
  },

  {
    nome:"MousePad",
    preco: 50,
    categoria: "Informática",
    disponivel: true
  },

  {
    nome:"Teclado",
    preco: 150,
    categoria: "Perífericos",
    disponivel: false
  }
]

const [primeiroProduto, segundoProduto] = produtos;

console.log("- Primeiro Produto -");
console.log(primeiroProduto);

console.log("\n- Segundo Produto -");
console.log(segundoProduto);