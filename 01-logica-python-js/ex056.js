let somaidade = 0;
let mediaIdade = 0;
let maioridadeHomem = 0;
let nomeVelho = '';
let totmulher20 = 0;


const prompt = require("prompt-sync")();

for(let i = 1; i <= 5; i++) {
 let lista = prompt(` === ${i}° pessoa ===`)

 let nome = prompt('Nome: ').trim();
 let idade = prompt('Idade: ')
 let sexo = prompt('Sexo [M/F]: ').trim();

 somaidade += idade;

 if(i == 1) {
  maioridadeHomem = idade;
  nomeVelho = nome;
  if(sexo in 'Mn' && idade > maioridadeHomem) {
    maioridadeHomem = idade;
    nomeVelho = nome;
  } if( sexo in 'Ff' && idade < 20) 
    totmulher20  += 1;

    mediaIdade = somaidade / 4
 }
}
