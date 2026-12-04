const prompt = require('prompt-sync')()

let primeiro = Number(prompt('Primeiro termo: '))
let razao = Number(prompt('Razão do PA: '))
let termo = primeiro
let cont = 1
let total = 0
let mais = 10

while (mais != 0) {
  total = total + mais
  while (cont <= total) {
    process.stdout.write(`${termo} -> `)
    termo += razao
    cont + 1
    console.log('Pausa..')
    mais = prompt('Quantos termos você quer mostrar a mais?')
  }
  console.log(`Progressão finalizada com ${total} termos mostrados.`)
}
