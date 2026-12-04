// const prompt = require('prompt-sync')()

// let computador = Math.floor(Math.random() * 11) 
// let Jogador = Number(prompt('Digite um número: '))

// while(Jogador !== computador) {
//   console.log(`Computador: ${computador}`);
//   console.log(`Jogador ${Jogador}`)
//   console.log('Computador ganhou!')

//   Jogador = Number(prompt('Tente novamente: '))
// }
//   console.log(`Computador: ${computador}`);
//   console.log(`Jogador ${Jogador}`)
//   console.log('Jogador ganhou!')

const prompt = require('prompt-sync')();

let computador = Math.floor(Math.random() * 10);
let jogador = Number(prompt("Digite um número: "))

while(jogador !== computador) {
  console.log(`Computador: ${computador}`)
  console.log(`Jogador: ${jogador}`)
  console.log('Computador ganhou')

  console.log('---------------');


 jogador = Number(prompt('Digite um número novamente: '))

}

console.log(`Computador: ${computador}`)
console.log(`Jogador: ${jogador}`)
console.log('Jogador ganhou!')



