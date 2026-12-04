const notasEscolar = new Map();

notasEscolar.set("Pedro", 10);
notasEscolar.set("João", 7);
notasEscolar.set("Jão", 5);
notasEscolar.set("Lucas", 3.5);
notasEscolar.set("Jonh", 6);

let soma = 0;

notasEscolar.forEach((nome,nota)=>{
  console.log(`Aluno: ${nome} | Nota: ${nota}`);

  soma += nota;
});

const media = soma / notasEscolar.size;
console.log("-------------------")
console.log("Alunos Aprovados: ");

notasEscolar.forEach((nota,nome)=> {
  if(nota >= 7) {
    console.log(`${nome}: ${nota}`);
  }
});