const produtos = [
  {
    nome: "Notebook",
    preco: 2500,
    categoria: "Eletrônicos"
  },
  {
    nome: "Teclado",
    preco: 150,
    categoria: "Periféricos"
  },
  {
    nome:"Mouse",
    preco: 150,
    categoria: "Periféricos"
  }
];

const [primeiroProduto, segundoProduto] = produtos;

const {nome: nome1, preco: preco1, categoria: categoria1} = primeiroProduto;

const {nome: nome2, preco: preco2, categoria: categoria2} = segundoProduto;

console.log("--- PRIMEIRO PRODUTO ---");
console.log("Produto:",nome1);
console.log("Preço:",preco1);
console.log("Categoria:",categoria1);

console.log("\n--- SEGUNDO PRODUTO ---");
console.log("Produto:",nome2);
console.log("Preço:",preco2);
console.log("Categoria:",categoria2)