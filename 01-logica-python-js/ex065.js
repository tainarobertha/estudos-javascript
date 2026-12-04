const prompt = require('prompt-sync')();
let soma = quant = media = maior = menor = 0;
let num;
let resp = 'Ss'
while('Ss'.includes(resp)) {
  num = Number(prompt('Digite um número: '))
  // soma = soma + num 
  soma += num
  quant += 1

  if(quant == 1) {
    maior = menor = num
  } else {
    if(num > maior) {
      maior = num
    } if (num < menor) {
      menor = num
    }
  }

  resp = prompt('Quer continuar [S/N]? ').split();
}