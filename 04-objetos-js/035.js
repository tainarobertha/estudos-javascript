// Sistema de vendas
const vendas = {
  notebook: 3,
  celular: 10,
  teclado: 0,
  mouse: 4,
  monitor: 7
}
console.log(" -- PRODUTOS E QUANTIDADE --")
for(let [produto, quantidade] of Object.entries(vendas)) {
  console.log(produto + ": " + quantidade);
}


console.log("\n -- PRODUTOS COM ESTOQUE ABAIXO DE 5: --")
for(let [produto, quantidade] of Object.entries(vendas)) {
  if(quantidade < 5) {
    console.log(produto + ": " + quantidade);
  }
}

console.log("\n VERIFICANDO ESTOQUE: ")
let existeSemEstoque = false;

for (let [produto, quantidade] of Object.entries(vendas)) {
    if (quantidade === 0) {
        existeSemEstoque = true;
    }
}

if (existeSemEstoque) {
    console.log("Existe produto sem estoque.");
} else {
    console.log("Não existe produto sem estoque.");
}


console.log("\n QUANTIDADE DE PRODUTOS ABAIXO DE 5:");
let contador = 0;

for(let [produto, quantidade] of Object.entries(vendas)) {
  if(quantidade < 5) {
    contador++
  }
}
console.log(contador);