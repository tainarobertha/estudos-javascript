const notas = {
  por: 5,
  mat: 8,
  his: 7,
}

console.log("-- NOTAS ESCOLARES --")
const valores = Object.values(notas);

for(let valor of valores) {
  console.log(valor);
}

console.log("\n-- QUANTIDADE DE NOTAS --");
const quantidadeN = Object.values(notas).length;
console.log(quantidadeN);