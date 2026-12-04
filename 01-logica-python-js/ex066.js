const prompt = require('prompt-sync')();
let soma = cont = 0;

while(true) {
  let num = Number(prompt('Digite um número, para parar [999]: '))

  if (num == 999) {
    break
  }

  cont += 1
  soma += num
}

console.log(`A soma dos ${cont} valores foi de ${soma}`)