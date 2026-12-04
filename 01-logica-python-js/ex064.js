const prompt = require('prompt-sync')()

let num = cont = soma = 0

num = Number(prompt('Digite um número [999] para parar: '))
while (num != 999) {
  soma += num
  cont += 1
  num = Number(prompt(`Digite um número [999] para parar: `))
}
console.log(`Você digitou ${cont} números e a soma entre eles foi ${soma}`)