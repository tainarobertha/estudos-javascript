const prompt = require("prompt-sync")();
let itens = ['Pedra', 'Papel', 'Tesoura']
let computador = Math.floor(Math.random() * 3);

// console.log(computador)

console.log(`=== SUAS OPÇÕES ===
[0] PEDRA
[1] PAPEL
[2] TESOURA`)

let jogador = Number(prompt('Qual é a sua jogada: '))

console.log(`Computador jogou: ${itens[computador]}`)
console.log(`Jogador jogou: ${itens[jogador]}`)