const produtos = [
  {
    nome: "Notebook",
    preco: 2500,
    estoque: 10
  },

  {
    nome: "Televisão",
    preco: 3500,
    estoque: 50
  },

  {
    nome: "Caixa de Som",
    preco: 2000,
    estoque: 100
  }
]

const [primeitoProduto, segundoProduto] = produtos;

const {nome: nome1, preco: preco1, estoque: estoque1} = primeitoProduto;

const {nome: nome2, preco: preco2, estoque: estoque2} = segundoProduto; 

console.log(" -- PRIMEIRO PRODUTO --");
console.log("Nome:",nome1);
console.log("Preço:",preco1);
console.log("Estoque:",estoque1);

console.log("\n -- SEGUNDO PRODUTO --");
console.log("Nome:",nome2);
console.log("Preço:",estoque2);
console.log("Estoque:",estoque2);