const prompt = require("prompt-sync")();

let soma = 0;
let cont = 0;

for(let i = 1; i <= 6; i++) {
  let num = Number(prompt(`Digite o ${i} valor: `))
  if (num % 2 == 0) {
    soma = soma + num;
    cont = cont + 1;
  }
}
console.log(`Você informou ${cont} números PARES e a soma foi ${soma}`);