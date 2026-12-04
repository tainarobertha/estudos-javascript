const cadastroAlunos = []

cadastroAlunos.push({
  nome: "Maria",
  idade: 30,
  nota: 5
});

cadastroAlunos.push({
  nome: "Pedro",
  idade: 20,
  nota: 8
});

cadastroAlunos.map((aluno)=> {
  console.log(aluno.nome)
});
