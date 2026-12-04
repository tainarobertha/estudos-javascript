const prompt = require('prompt-sync')()

console.log('--- Sequência Fibonacci')

let n1 = 0
let n2 = 1

let pergunta = Number(prompt('Quantos termos quer ver: '))

process.stdout.write(`${n1} -> ${n2}`)

let cont = 3
let n3

while (cont <= pergunta) {
  n3 = n1 + n2
  process.stdout.write(` -> ${n3}`)

  n1 = n2
  n2 = n3

  cont += 1
}
