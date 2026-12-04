const alunos = new Map();

const presentes = new Set();

alunos.set(1,"Lucas");
alunos.set(2,"Pedro");
alunos.set(3,"Joaquim");
alunos.set(4,"Maria");

presentes.add("Lucas");
presentes.add("Maria");

 function alunoPresente(nome) {
  if(presentes.has(nome)) {
    return `${nome} está presente!`;
  } else {
    return `${nome} não está presente!`;
  }
 }

 console.log(alunoPresente("Maria"));

// Exibir alunos presentes
 function exibirPresentes() {
  for(const nome of presentes) {
    console.log(nome);
  }
 }
exibirPresentes();

// Exibir quantidade de presente
function quantidadePresente() {
  return presentes.size;
}
console.log("Quantidade de presentes:", quantidadePresente());

function identificarAusentes() {
  for(const [id, nome] of alunos) {
    if(!presentes.has(nome)) {
      console.log(nome);
    }
  }
}
identificarAusentes();