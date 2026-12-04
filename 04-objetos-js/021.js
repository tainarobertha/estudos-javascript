// Objetos.keys - Pega chaves e transforma em array
const produto = {
  nome: "Computador",
  preco: 2000,
  ano: 2025,
  marca: "Lenovo"
}

const chaves = Object.keys(produto);

for(let chave of chaves) {
  console.log(chave);
}
