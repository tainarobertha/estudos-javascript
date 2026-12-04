const prompt = require('prompt-sync')()

let primeiroT = Number(prompt('Primeiro termo: '))
let razao = Number(prompt('Razão do PA: '))
let termo = primeiroT
let cont = 1

while (cont <= 10) {
  process.stdout.write(`${termo} -> `)
  termo += razao
  cont += 1
}
console.log('Fim..')