const alunos = [
  {
    nome: "João",
    idade: 25,
    curso: "Ciência da Computação"
  },

  {
    nome: "Pedro",
    idade: 19,
    curso: "ADS"
  }
];

const [primeiroAluno, segundoAluno] = alunos;

const {nome: nome1, curso: curso1} = primeiroAluno;
const {nome: nome2, curso: curso2} = segundoAluno;

console.log("-- PRIMEIRO ALUNO --");
console.log("Nome:",nome1);
console.log("Curso:",curso1);

console.log("\n-- SEGUNDO ALUNO --");
console.log("Nome:",nome2);
console.log("Curso:",nome2);