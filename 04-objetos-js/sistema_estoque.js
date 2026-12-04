// Sistema de notas de aluno
const notasEscolares = {
  portugues: 8,
  matematica: 5,
  historia: 9,
  geografia: 6,
  ingles: 7
}

console.log(">> MATÉRIAS ESCOLARES <<")
const materias = Object.keys(notasEscolares);

for(let materia of materias) {
  console.log(materia);
}

console.log("\n>> NOTAS ESCOLRES << ");
const notas = Object.values(notasEscolares);

for(let nota of notas) {
  console.log(nota);
}

console.log("\n -- MATÉRIAS E NOTAS --");
for(let [materia, nota] of Object.entries(notasEscolares)) {
  console.log(materia + " -> " + nota);
}

console.log("\n -- MATÉRIAS APROVADA --");
for(let [materia, nota] of Object.entries(notasEscolares)) {
  if(nota >= 7) {
    console.log(materia + ": " + nota);
  }
}

console.log("\n-- MAIOR NOTA --");
let maiorNota = 0;

for(let nota of Object.values(notasEscolares)) {
  if(nota > maiorNota) {
    maiorNota = nota;
  }
}
console.log(maiorNota);

console.log("\n-- MÉDIA DAS NOTAS --");

let soma = 0;
for(let nota of Object.values(notasEscolares)) {
  soma += nota;
}

const media = soma / Object.values(notasEscolares).length;
console.log("Média:",media)