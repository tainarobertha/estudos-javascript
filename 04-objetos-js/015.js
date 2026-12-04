const alunos = [
  {nome: "João", idade: 22 , nota: 8},
  {nome: "Pedro", idade: 18 , nota: 10},
  {nome: "Gabriel", idade: 26 , nota: 6}
];

function removerAluno(nome) {
  const indice = alunos.findIndex((aluno) => {
    return aluno.nome === nome;
  });

  if(indice !== -1) {
    alunos.splice(indice, 1);
    console.log(`${nome} foi removido com sucesso!`);
  } else {
    console.log(`${nome} não foi encontrado!`)
  }
}

console.log("=== LISTA ANTES ===")
console.log(alunos);

removerAluno("Pedro");

console.log("\n === LISTA ATUALIZADA ===");
console.log(alunos);