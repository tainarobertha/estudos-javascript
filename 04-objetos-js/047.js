const produtos = [
  {
    nome: "Notebook",
    preco: 2500,
    disponivel: true
  },

  {
    nome: "MousePad",
    preco: 150,
    disponivel: true
  },

  {
    nome: "Teclado",
    preco: 200,
    disponivel: false
  }
];

const [produto1, , produto3] = produtos;

const {nome: nome1 , disponivel: disponivel1} = produto1;
const {nome: nome3, disponivel: disponivel3} = produto3;

console.log("Nome:",nome1);
console.log("Disponível:",disponivel1);

console.log("\n== SEGUNDO PRODUTO ==");
console.log("Nome:",nome3);
console.log("Disponível:", disponivel3);