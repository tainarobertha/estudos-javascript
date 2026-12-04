const prompt = require('prompt-sync')();

console.log('=== Jogo de Advinhação ===');
console.log('>> Computador VS Usuário <<')

let computador = Math.floor(Math.random() * 11);
// console.log(computador)

let acertou = 0;
let palpites = false;
let jogador;
while (!acertou) {
   jogador = Number(prompt('Qual é seu palpite: '));
   palpites += 1;
   if( jogador == computador) {
    acertou = true
   } else {
    if (jogador < computador) {
      console.log('Mais..Tente mais uma vez')
    } else if (jogador > computador) {
      console.log('Menos.. tente mais uma vez')
    }
   }
}
console.log(`Acertou com ${palpites} tentativas, Parabéns!!`)