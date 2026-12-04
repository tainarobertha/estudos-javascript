// Sistema de alunos

const alunos = [
  { nome: "Ana", nota: 8 },
  { nome: "Pedro", nota: 5 },
  { nome: "Maria", nota: 10 }
];

// Alunos aprovados
const resultadoNota = alunos.filter((aluno) => {
  return aluno.nota >= 7;
});

// Nomes dos alunos
const exibir = alunos.map((aluno) => {
  return aluno.nome;
});

// Soma das notas
const somaNotas = alunos.reduce((acumulador, aluno) => {
  return acumulador + aluno.nota;
}, 0);

// Média das notas
const media = somaNotas / alunos.length;

console.log("=== NOMES ===");
console.log(exibir);

console.log("\n=== APROVADOS ===");
console.log(resultadoNota);

console.log("\n=== SOMA DAS NOTAS ===");
console.log(somaNotas);

console.log("\n=== MÉDIA DA TURMA ===");
console.log(media.toFixed(2));