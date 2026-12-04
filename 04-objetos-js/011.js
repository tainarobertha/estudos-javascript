const cadastroAlunos = [];

cadastroAlunos.push({
  nome: "Maria",
  idade: 20,
  nota: 7.8
});

cadastroAlunos.push({
  nome: "Pedro",
  idade: 25,
  nota: 5
});

cadastroAlunos.push({
  nome: "João",
  idade: 28,
  nota: 6
});

cadastroAlunos.forEach((aluno)=> {
  console.log("Nome:", aluno.nome)
  console.log("Idade:",aluno.idade)
  console.log("Nota:", aluno.nota)
  console.log("------------------------");
});