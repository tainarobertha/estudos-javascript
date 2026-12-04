const alunos = [];

alunos.push({
  nome: "João",
  idade: 20,
  nota: 7
});

alunos.push({
  nome: "Pedro",
  idade: 25,
  nota: 9
});

alunos.push({
  nome: "Cleiton",
  idade: 19,
  nota: 5
});

const alunoEncontrado = alunos.find((aluno) => {
  return aluno.nome === "Pedro";
});

console.log(alunoEncontrado);