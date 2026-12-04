let pMaior = 0;
let pMenor = 0;

const prompt = require("prompt-sync")();

for(let i = 1; i <= 5; i++) {
  let peso = Number(prompt(`Peso da ${i}° pessoa: `))

  if(i == 1) {
    pMaior = peso
    pMenor = peso
  } else {
    if(peso > pMaior) 
      pMaior = peso
      if(peso < pMenor)
        pMenor = peso
  }
}

console.log(`O maior peso lido foi de ${pMaior}kg`)
console.log(`O menor peso lido foi de ${pMenor}kg`)