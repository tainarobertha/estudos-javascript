// Grupo de maioridade 

const prompt = require("prompt-sync")();

const anoAtual = new Date().getFullYear();

// let totalNasc = Number(prompt('Ano de nascimento: '))

let totmaior = 0;
let totmenor = 0;

for(let i = 1; i <= 7; i++) {
 let nasc = Number(prompt(`Em que ano de nascimento a ${i}° pessoa nasceu: `))
 let idade = anoAtual - nasc;
 console.log(`Essa pessoa tem ${idade} anos de idade`)

  if(idade >= 21) {
  totmaior += 1
  }else {
  totmenor +=1
  }
}

console.log(`Ao todo tivemos ${totmaior} pessoas maiores de idade`)

console.log(`E também tivemmos ${totmenor} menores de idade!`)